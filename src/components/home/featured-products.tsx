import Link from "next/link";
import ProductCard from "@/components/products/product-card";
import { Product } from "@/types";

interface FeaturedProductsProps {
  products: (Product & { first_image?: string })[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section style={{ padding: "5rem 1rem", background: "#0a0a0a" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 className="section-title">Sản phẩm <span>nổi bật</span></h2>
        <p className="section-subtitle">Điện thoại chất lượng, giá tốt nhất thị trường</p>

        {products.length === 0 ? (
          <div style={{ textAlign: "center", color: "#a3a3a3", padding: "4rem 0" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>📱</div>
            <p style={{ marginBottom: "1.5rem" }}>Chưa có sản phẩm nổi bật. Liên hệ để được tư vấn!</p>
            <a href="tel:0342220901" className="btn-primary">📞 Gọi ngay</a>
          </div>
        ) : (
          <>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "1rem",
              marginBottom: "2.5rem",
            }}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div style={{ textAlign: "center" }}>
              <Link href="/san-pham" className="btn-secondary" style={{ display: "inline-flex" }}>
                Xem tất cả sản phẩm →
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
