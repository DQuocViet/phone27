import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";
import { slugify } from "@/lib/utils";

async function requireAuth() {
  const auth = await getAuthFromCookies();
  if (!auth) return null;
  return auth;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAuth();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const { id } = await params;
    const { env } = getCloudflareContext();

    const product = await env.DB.prepare(
      "SELECT * FROM products WHERE id = ? AND deleted_at IS NULL"
    ).bind(parseInt(id)).first();

    if (!product) return Response.json({ success: false, error: "Sản phẩm không tồn tại" }, { status: 404 });

    const images = await env.DB.prepare(
      "SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC"
    ).bind(product.id).all();

    return Response.json({ success: true, data: { ...product, images: images.results } });
  } catch (error) {
    console.error("Admin product GET error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAuth();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const { id } = await params;
    const productId = parseInt(id);
    const { env } = getCloudflareContext();

    const existing = await env.DB.prepare(
      "SELECT id FROM products WHERE id = ? AND deleted_at IS NULL"
    ).bind(productId).first();
    if (!existing) return Response.json({ success: false, error: "Sản phẩm không tồn tại" }, { status: 404 });

    const body = (await request.json()) as {
      name?: string;
      slug?: string;
      brand?: string;
      model?: string;
      storage?: string;
      color?: string;
      condition?: string;
      price?: number;
      original_price?: number;
      stock_quantity?: number;
      warranty?: string;
      description?: string;
      status?: string;
      is_featured?: boolean;
      is_hot?: boolean;
      images?: Array<{ id?: number; image_url: string; r2_key?: string; sort_order?: number }>;
    };

    if (body.price !== undefined && body.price <= 0) {
      return Response.json({ success: false, error: "Giá không hợp lệ" }, { status: 400 });
    }

    // Check slug uniqueness if changing
    if (body.slug) {
      const slugConflict = await env.DB.prepare(
        "SELECT id FROM products WHERE slug = ? AND id != ?"
      ).bind(body.slug, productId).first();
      if (slugConflict) return Response.json({ success: false, error: "Slug đã tồn tại" }, { status: 400 });
    } else if (body.name) {
      body.slug = slugify(body.name);
    }

    const now = new Date().toISOString();

    await env.DB.prepare(
      `UPDATE products SET
        name = COALESCE(?, name),
        slug = COALESCE(?, slug),
        brand = COALESCE(?, brand),
        model = COALESCE(?, model),
        storage = COALESCE(?, storage),
        color = COALESCE(?, color),
        condition = COALESCE(?, condition),
        price = COALESCE(?, price),
        original_price = COALESCE(?, original_price),
        stock_quantity = COALESCE(?, stock_quantity),
        warranty = COALESCE(?, warranty),
        description = COALESCE(?, description),
        status = COALESCE(?, status),
        is_featured = COALESCE(?, is_featured),
        is_hot = COALESCE(?, is_hot),
        updated_at = ?
       WHERE id = ?`
    ).bind(
      body.name || null, body.slug || null, body.brand || null,
      body.model || null, body.storage || null, body.color || null,
      body.condition || null, body.price || null, body.original_price || null,
      body.stock_quantity ?? null, body.warranty || null, body.description || null,
      body.status || null,
      body.is_featured !== undefined ? (body.is_featured ? 1 : 0) : null,
      body.is_hot !== undefined ? (body.is_hot ? 1 : 0) : null,
      now, productId
    ).run();

    // Replace images if provided
    if (body.images !== undefined) {
      await env.DB.prepare("DELETE FROM product_images WHERE product_id = ?").bind(productId).run();
      if (body.images.length > 0) {
        const imgStmts = body.images.map((img, i) =>
          env.DB.prepare(
            "INSERT INTO product_images (product_id, image_url, r2_key, sort_order, created_at) VALUES (?, ?, ?, ?, ?)"
          ).bind(productId, img.image_url, img.r2_key || null, img.sort_order ?? i, now)
        );
        await env.DB.batch(imgStmts);
      }
    }

    const updated = await env.DB.prepare("SELECT * FROM products WHERE id = ?").bind(productId).first();
    return Response.json({ success: true, data: updated });
  } catch (error) {
    console.error("Admin product PUT error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireAuth();
    if (!auth) return Response.json({ success: false, error: "Chưa đăng nhập" }, { status: 401 });

    const { id } = await params;
    const productId = parseInt(id);
    const { env } = getCloudflareContext();

    const product = await env.DB.prepare(
      "SELECT id FROM products WHERE id = ? AND deleted_at IS NULL"
    ).bind(productId).first();
    if (!product) return Response.json({ success: false, error: "Sản phẩm không tồn tại" }, { status: 404 });

    const now = new Date().toISOString();
    await env.DB.prepare(
      "UPDATE products SET deleted_at = ?, status = 'inactive', updated_at = ? WHERE id = ?"
    ).bind(now, now, productId).run();

    return Response.json({ success: true, message: "Đã xóa sản phẩm" });
  } catch (error) {
    console.error("Admin product DELETE error:", error);
    return Response.json({ success: false, error: "Có lỗi xảy ra" }, { status: 500 });
  }
}
