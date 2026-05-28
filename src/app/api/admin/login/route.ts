import { getCloudflareContext } from "@opennextjs/cloudflare";
import { verifyPassword } from "@/lib/crypto";
import { signToken, setAuthCookie } from "@/lib/auth";
import { validateEmail } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email: string; password: string };
    const { email, password } = body;

    if (!email || !password) {
      return Response.json(
        { success: false, error: "Email và mật khẩu là bắt buộc" },
        { status: 400 }
      );
    }
    if (!validateEmail(email)) {
      return Response.json(
        { success: false, error: "Email không hợp lệ" },
        { status: 400 }
      );
    }

    const { env } = getCloudflareContext();
    const user = await env.DB.prepare(
      "SELECT id, email, password_hash, name, role FROM users WHERE email = ?"
    )
      .bind(email.toLowerCase())
      .first<{ id: number; email: string; password_hash: string; name: string; role: string }>();

    if (!user) {
      return Response.json(
        { success: false, error: "Email hoặc mật khẩu không đúng" },
        { status: 401 }
      );
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      return Response.json(
        { success: false, error: "Email hoặc mật khẩu không đúng" },
        { status: 401 }
      );
    }

    const token = await signToken({ userId: user.id, email: user.email, role: user.role });
    await setAuthCookie(token);

    return Response.json({
      success: true,
      data: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
