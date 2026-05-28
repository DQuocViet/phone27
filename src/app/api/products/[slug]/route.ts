import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const { env } = getCloudflareContext();

  const product = await env.DB.prepare(
    "SELECT * FROM products WHERE slug = ? AND status = 'active' AND deleted_at IS NULL"
  )
    .bind(slug)
    .first();

  if (!product) {
    return Response.json(
      { success: false, error: "Sản phẩm không tồn tại" },
      { status: 404 }
    );
  }

  const images = await env.DB.prepare(
    "SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC"
  )
    .bind(product.id)
    .all();

  return Response.json({
    success: true,
    data: { ...product, images: images.results },
  });
}
