import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function GET(request: Request) {
  const { env } = getCloudflareContext();
  const url = new URL(request.url);
  const search = url.searchParams.get("search") || "";
  const brand = url.searchParams.get("brand") || "";
  const min_price = parseFloat(url.searchParams.get("min_price") || "0");
  const max_price = parseFloat(url.searchParams.get("max_price") || "999999999");
  const sort = url.searchParams.get("sort") || "newest";
  const page = Math.max(1, parseInt(url.searchParams.get("page") || "1"));
  const limit = Math.min(50, Math.max(1, parseInt(url.searchParams.get("limit") || "12")));
  const offset = (page - 1) * limit;

  let orderBy = "p.created_at DESC";
  if (sort === "price_asc") orderBy = "p.price ASC";
  else if (sort === "price_desc") orderBy = "p.price DESC";

  const conditions = ["p.status = 'active'", "p.deleted_at IS NULL"];
  const params: (string | number)[] = [];

  if (search) {
    conditions.push("p.name LIKE ?");
    params.push(`%${search}%`);
  }
  if (brand) {
    conditions.push("p.brand = ?");
    params.push(brand);
  }
  if (min_price > 0) {
    conditions.push("p.price >= ?");
    params.push(min_price);
  }
  if (max_price < 999999999) {
    conditions.push("p.price <= ?");
    params.push(max_price);
  }

  const where = conditions.join(" AND ");

  const countResult = await env.DB.prepare(
    `SELECT COUNT(*) as total FROM products p WHERE ${where}`
  )
    .bind(...params)
    .first<{ total: number }>();
  const total = countResult?.total || 0;

  const products = await env.DB.prepare(`
    SELECT p.*, pi.image_url as first_image
    FROM products p
    LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.sort_order = (
      SELECT MIN(sort_order) FROM product_images WHERE product_id = p.id
    )
    WHERE ${where}
    ORDER BY ${orderBy}
    LIMIT ? OFFSET ?
  `)
    .bind(...params, limit, offset)
    .all();

  const totalPages = Math.ceil(total / limit);

  return Response.json({
    success: true,
    data: products.results,
    total,
    page,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  });
}
