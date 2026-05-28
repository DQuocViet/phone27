import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await getAuthFromCookies();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const { id } = await params;
    const orderId = parseInt(id);
    const body = (await request.json()) as { internal_note: string };
    const { internal_note } = body;

    if (internal_note === undefined || internal_note === null) {
      return Response.json({ success: false, error: "Thiếu nội dung ghi chú" }, { status: 400 });
    }

    const { env } = getCloudflareContext();

    const order = await env.DB.prepare("SELECT id FROM orders WHERE id = ?")
      .bind(orderId)
      .first();

    if (!order) {
      return Response.json({ success: false, error: "Đơn hàng không tồn tại" }, { status: 404 });
    }

    const now = new Date().toISOString();
    await env.DB.prepare(
      "UPDATE orders SET internal_note = ?, updated_at = ? WHERE id = ?"
    ).bind(internal_note.trim(), now, orderId).run();

    return Response.json({ success: true, message: "Đã cập nhật ghi chú" });
  } catch (error) {
    console.error("Admin order note PUT error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
