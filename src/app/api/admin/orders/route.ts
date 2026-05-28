import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";

export async function GET(request: Request) {
  try {
    const auth = await getAuthFromCookies();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const { env } = getCloudflareContext();
    const url = new URL(request.url);
    const status = url.searchParams.get("status") || "";
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, parseInt(url.searchParams.get("limit") || "20")));
    const offset = (page - 1) * limit;

    const conditions: string[] = [];
    const params: (string | number)[] = [];

    if (status) {
      conditions.push("status = ?");
      params.push(status);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const countResult = await env.DB.prepare(
      `SELECT COUNT(*) as total FROM orders ${where}`
    ).bind(...params).first<{ total: number }>();
    const total = countResult?.total || 0;

    const orders = await env.DB.prepare(
      `SELECT * FROM orders ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`
    ).bind(...params, limit, offset).all();

    return Response.json({
      success: true,
      data: orders.results,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Admin orders GET error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
