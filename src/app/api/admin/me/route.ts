import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";

export async function GET() {
  try {
    const auth = await getAuthFromCookies();
    if (!auth) {
      return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });
    }

    const { env } = getCloudflareContext();
    const user = await env.DB.prepare(
      "SELECT id, email, name, role, created_at FROM users WHERE id = ?"
    )
      .bind(auth.userId)
      .first<{ id: number; email: string; name: string; role: string; created_at: string }>();

    if (!user) {
      return Response.json({ success: false, error: "Người dùng không tồn tại" }, { status: 404 });
    }

    return Response.json({ success: true, data: user });
  } catch (error) {
    console.error("Me error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
