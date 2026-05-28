import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await getAuthFromCookies();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const { id } = await params;
    const { env } = getCloudflareContext();

    const order = await env.DB.prepare(
      "SELECT * FROM orders WHERE id = ?"
    ).bind(parseInt(id)).first();

    if (!order) {
      return Response.json({ success: false, error: "Đơn hàng không tồn tại" }, { status: 404 });
    }

    const items = await env.DB.prepare(
      "SELECT * FROM order_items WHERE order_id = ?"
    ).bind(order.id).all();

    return Response.json({
      success: true,
      data: { ...order, items: items.results },
    });
  } catch (error) {
    console.error("Admin order GET error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
