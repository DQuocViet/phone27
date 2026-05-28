import { notFound } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import ProductDetailClient from "@/components/products/product-detail-client";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  try {
    const { env } = getCloudflareContext();
    const product = await env.DB.prepare(
      "SELECT * FROM products WHERE slug = ? AND status = 'active' AND deleted_at IS NULL"
    ).bind(slug).first();

    if (!product) notFound();

    const images = await env.DB.prepare(
      "SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC"
    ).bind((product as any).id).all();

    return <ProductDetailClient product={product as any} images={images.results as any} />;
  } catch {
    notFound();
  }
}
