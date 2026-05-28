import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";

const VALID_STATUSES = ["pending", "confirmed", "shipping", "completed", "cancelled"] as const;
type OrderStatus = (typeof VALID_STATUSES)[number];

interface OrderRow {
  id: number;
  order_code: string;
  status: string;
  stock_deducted: number;
}

interface OrderItemRow {
  id: number;
  product_id: number;
  quantity: number;
}

interface ProductStockRow {
  id: number;
  stock_quantity: number;
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await getAuthFromCookies();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const { id } = await params;
    const orderId = parseInt(id);
    const body = (await request.json()) as { status: string };
    const { status } = body;

    if (!status || !VALID_STATUSES.includes(status as OrderStatus)) {
      return Response.json(
        {
          success: false,
          error: `Trạng thái không hợp lệ. Cho phép: ${VALID_STATUSES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    const { env } = getCloudflareContext();

    const order = await env.DB.prepare("SELECT * FROM orders WHERE id = ?")
      .bind(orderId)
      .first<OrderRow>();

    if (!order) {
      return Response.json({ success: false, error: "Đơn hàng không tồn tại" }, { status: 404 });
    }

    if (order.status === status) {
      return Response.json({ success: false, error: "Trạng thái không thay đổi" }, { status: 400 });
    }

    const now = new Date().toISOString();

    // Handle cancellation: restore stock if it was deducted
    if (status === "cancelled" && order.stock_deducted === 1) {
      const items = await env.DB.prepare("SELECT * FROM order_items WHERE order_id = ?")
        .bind(orderId)
        .all<OrderItemRow>();

      if (items.results.length > 0) {
        const restoreStmts = [];

        for (const item of items.results) {
          const product = await env.DB.prepare("SELECT id, stock_quantity FROM products WHERE id = ?")
            .bind(item.product_id)
            .first<ProductStockRow>();

          const beforeQty = product?.stock_quantity ?? 0;
          const afterQty = beforeQty + item.quantity;

          restoreStmts.push(
            env.DB.prepare(
              "UPDATE products SET stock_quantity = stock_quantity + ?, updated_at = ? WHERE id = ?"
            ).bind(item.quantity, now, item.product_id)
          );
          restoreStmts.push(
            env.DB.prepare(
              "INSERT INTO inventory_logs (product_id, order_id, type, quantity, before_quantity, after_quantity, note, created_at) VALUES (?, ?, 'restore', ?, ?, ?, ?, ?)"
            ).bind(
              item.product_id,
              orderId,
              item.quantity,
              beforeQty,
              afterQty,
              `Hoàn kho do hủy đơn ${order.order_code}`,
              now
            )
          );
        }

        restoreStmts.push(
          env.DB.prepare(
            "UPDATE orders SET status = ?, stock_deducted = 0, updated_at = ? WHERE id = ?"
          ).bind(status, now, orderId)
        );

        await env.DB.batch(restoreStmts);
        return Response.json({ success: true, message: "Đã hủy đơn và hoàn kho" });
      }
    }

    await env.DB.prepare("UPDATE orders SET status = ?, updated_at = ? WHERE id = ?")
      .bind(status, now, orderId)
      .run();

    return Response.json({ success: true, message: "Đã cập nhật trạng thái" });
  } catch (error) {
    console.error("Admin order status PUT error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
