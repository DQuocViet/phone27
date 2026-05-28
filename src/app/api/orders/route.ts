import { getCloudflareContext } from "@opennextjs/cloudflare";
import { generateOrderCode, validatePhone } from "@/lib/utils";

interface OrderItemInput {
  product_id: number;
  quantity: number;
}

interface ProductRow {
  id: number;
  name: string;
  price: number;
  stock_quantity: number;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      customer_name: string;
      customer_phone: string;
      customer_address: string;
      customer_note?: string;
      items: OrderItemInput[];
    };

    const { customer_name, customer_phone, customer_address, customer_note, items } = body;

    if (!customer_name?.trim())
      return Response.json({ success: false, error: "Vui lòng nhập họ tên" }, { status: 400 });
    if (!customer_phone?.trim())
      return Response.json(
        { success: false, error: "Vui lòng nhập số điện thoại" },
        { status: 400 }
      );
    if (!validatePhone(customer_phone))
      return Response.json(
        { success: false, error: "Số điện thoại không hợp lệ" },
        { status: 400 }
      );
    if (!customer_address?.trim())
      return Response.json({ success: false, error: "Vui lòng nhập địa chỉ" }, { status: 400 });
    if (!items?.length)
      return Response.json({ success: false, error: "Giỏ hàng trống" }, { status: 400 });
    if (items.length > 10)
      return Response.json({ success: false, error: "Quá nhiều sản phẩm" }, { status: 400 });

    const { env } = getCloudflareContext();

    const productDetails: Array<{
      id: number;
      name: string;
      price: number;
      stock: number;
      qty: number;
    }> = [];

    for (const item of items) {
      if (!item.product_id || item.quantity < 1)
        return Response.json(
          { success: false, error: "Thông tin sản phẩm không hợp lệ" },
          { status: 400 }
        );

      const product = await env.DB.prepare(
        "SELECT id, name, price, stock_quantity FROM products WHERE id = ? AND status = 'active' AND deleted_at IS NULL"
      )
        .bind(item.product_id)
        .first<ProductRow>();

      if (!product)
        return Response.json(
          { success: false, error: "Sản phẩm không tồn tại hoặc đã ngừng bán" },
          { status: 400 }
        );
      if (product.stock_quantity < item.quantity)
        return Response.json(
          {
            success: false,
            error: `Sản phẩm "${product.name}" chỉ còn ${product.stock_quantity} chiếc`,
          },
          { status: 400 }
        );

      productDetails.push({
        id: product.id,
        name: product.name,
        price: product.price,
        stock: product.stock_quantity,
        qty: item.quantity,
      });
    }

    const total_amount = productDetails.reduce((sum, p) => sum + p.price * p.qty, 0);
    const order_code = generateOrderCode();
    const now = new Date().toISOString();

    await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO orders (order_code, customer_name, customer_phone, customer_address, customer_note, total_amount, status, stock_deducted, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'pending', 0, ?, ?)"
      ).bind(
        order_code,
        customer_name.trim(),
        customer_phone.trim(),
        customer_address.trim(),
        customer_note || null,
        total_amount,
        now,
        now
      ),
    ]);

    const order = await env.DB.prepare("SELECT id FROM orders WHERE order_code = ?")
      .bind(order_code)
      .first<{ id: number }>();
    if (!order) throw new Error("Failed to create order");

    const updateStatements = productDetails.flatMap((p) => [
      env.DB.prepare(
        "INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, subtotal, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
      ).bind(order.id, p.id, p.name, p.price, p.qty, p.price * p.qty, now),
      env.DB.prepare(
        "UPDATE products SET stock_quantity = stock_quantity - ?, updated_at = ? WHERE id = ? AND stock_quantity >= ?"
      ).bind(p.qty, now, p.id, p.qty),
      env.DB.prepare(
        "INSERT INTO inventory_logs (product_id, order_id, type, quantity, before_quantity, after_quantity, note, created_at) VALUES (?, ?, 'deduct', ?, ?, ?, ?, ?)"
      ).bind(p.id, order.id, p.qty, p.stock, p.stock - p.qty, `Trừ kho cho đơn ${order_code}`, now),
    ]);

    updateStatements.push(
      env.DB.prepare(
        "UPDATE orders SET stock_deducted = 1, updated_at = ? WHERE id = ?"
      ).bind(now, order.id)
    );

    await env.DB.batch(updateStatements);

    return Response.json({
      success: true,
      data: { order_code },
      message: "Đặt hàng thành công!",
    });
  } catch (error) {
    console.error("Create order error:", error);
    return Response.json(
      { success: false, error: "Có lỗi xảy ra, vui lòng thử lại" },
      { status: 500 }
    );
  }
}
