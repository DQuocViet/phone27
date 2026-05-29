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
      SELECT p.*, (
        SELECT image_url FROM product_images
        WHERE product_id = p.id
        ORDER BY sort_order ASC LIMIT 1
      ) as first_image
      FROM products p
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
