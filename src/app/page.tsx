import { getCloudflareContext } from "@opennextjs/cloudflare";
import HeroSection from "@/components/home/hero-section";
import ServicesSection from "@/components/home/services-section";
import FeaturedProducts from "@/components/home/featured-products";
import WhyChooseUs from "@/components/home/why-choose-us";
import ContactSection from "@/components/home/contact-section";

async function getFeaturedProducts() {
  try {
    const { env } = getCloudflareContext();
    const result = await env.DB.prepare(`
      SELECT p.*, pi.image_url as first_image
      FROM products p
      LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.sort_order = (
        SELECT MIN(sort_order) FROM product_images WHERE product_id = p.id
      )
      WHERE p.status = 'active' AND p.deleted_at IS NULL AND p.is_featured = 1
      ORDER BY p.is_hot DESC, p.created_at DESC
      LIMIT 8
    `).all();
    return result.results;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <FeaturedProducts products={featuredProducts as any} />
      <WhyChooseUs />
      <ContactSection />
      {/* Bottom padding for mobile bar */}
      <div style={{ height: "60px" }} className="md:hidden" />
    </>
  );
}
