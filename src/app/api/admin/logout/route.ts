import { clearAuthCookie } from "@/lib/auth";

export async function POST() {
  try {
    await clearAuthCookie();
    return Response.json({ success: true, message: "Đã đăng xuất" });
  } catch (error) {
    console.error("Logout error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
