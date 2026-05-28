import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";
import { slugify } from "@/lib/utils";

async function requireAuth() {
  const auth = await getAuthFromCookies();
  if (!auth) return null;
  return auth;
}

export async function GET(request: Request) {
  try {
    const auth = await requireAuth();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const { env } = getCloudflareContext();
    const url = new URL(request.url);
    const search = url.searchParams.get("search") || "";
    const brand = url.searchParams.get("brand") || "";
    const status = url.searchParams.get("status") || "";
    const page = Math.max(1, parseInt(url.searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, parseInt(url.searchParams.get("limit") || "20")));
    const offset = (page - 1) * limit;

    const conditions = ["p.deleted_at IS NULL"];
    const params: (string | number)[] = [];

    if (search) { conditions.push("p.name LIKE ?"); params.push(`%${search}%`); }
    if (brand) { conditions.push("p.brand = ?"); params.push(brand); }
    if (status) { conditions.push("p.status = ?"); params.push(status); }

    const where = conditions.join(" AND ");

    const countResult = await env.DB.prepare(
      `SELECT COUNT(*) as total FROM products p WHERE ${where}`
    ).bind(...params).first<{ total: number }>();
    const total = countResult?.total || 0;

    const products = await env.DB.prepare(`
      SELECT p.*, pi.image_url as first_image
      FROM products p
      LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.sort_order = (
        SELECT MIN(sort_order) FROM product_images WHERE product_id = p.id
      )
      WHERE ${where}
      ORDER BY p.created_at DESC
      LIMIT ? OFFSET ?
    `).bind(...params, limit, offset).all();

    return Response.json({
      success: true,
      data: products.results,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("Admin products GET error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const auth = await requireAuth();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const body = (await request.json()) as {
      name: string;
      slug?: string;
      brand: string;
      model?: string;
      storage?: string;
      color?: string;
      condition?: string;
      price: number;
      original_price?: number;
      stock_quantity?: number;
      warranty?: string;
      description?: string;
      status?: string;
      is_featured?: boolean;
      is_hot?: boolean;
      images?: Array<{ image_url: string; r2_key?: string; sort_order?: number }>;
    };

    const { name, brand, price, images } = body;

    if (!name?.trim()) return Response.json({ success: false, error: "Tên sản phẩm là bắt buộc" }, { status: 400 });
    if (!brand?.trim()) return Response.json({ success: false, error: "Thương hiệu là bắt buộc" }, { status: 400 });
    if (!price || price <= 0) return Response.json({ success: false, error: "Giá không hợp lệ" }, { status: 400 });

    const slug = body.slug?.trim() || slugify(name);
    if (!slug) return Response.json({ success: false, error: "Slug không hợp lệ" }, { status: 400 });

    const { env } = getCloudflareContext();

    const existing = await env.DB.prepare("SELECT id FROM products WHERE slug = ?").bind(slug).first();
    if (existing) return Response.json({ success: false, error: "Slug đã tồn tại" }, { status: 400 });

    const now = new Date().toISOString();
    await env.DB.prepare(
      `INSERT INTO products (name, slug, brand, model, storage, color, condition, price, original_price, stock_quantity, warranty, description, status, is_featured, is_hot, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      name.trim(), slug, brand.trim(),
      body.model || null, body.storage || null, body.color || null,
      body.condition || "good", price,
      body.original_price || null, body.stock_quantity ?? 0,
      body.warranty || null, body.description || null,
      body.status || "active",
      body.is_featured ? 1 : 0, body.is_hot ? 1 : 0,
      now, now
    ).run();

    const product = await env.DB.prepare("SELECT * FROM products WHERE slug = ?").bind(slug).first();
    if (!product) throw new Error("Failed to retrieve created product");

    if (images?.length) {
      const imgStmts = images.map((img, i) =>
        env.DB.prepare(
          "INSERT INTO product_images (product_id, image_url, r2_key, sort_order, created_at) VALUES (?, ?, ?, ?, ?)"
        ).bind(product.id, img.image_url, img.r2_key || null, img.sort_order ?? i, now)
      );
      await env.DB.batch(imgStmts);
    }

    return Response.json({ success: true, data: product }, { status: 201 });
  } catch (error) {
    console.error("Admin products POST error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
