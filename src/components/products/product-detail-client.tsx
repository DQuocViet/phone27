"use client";
import { useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { formatPrice, getConditionLabel } from "@/lib/utils";
import { Product, ProductImage } from "@/types";

interface Props {
  product: Product;
  images: ProductImage[];
}

export default function ProductDetailClient({ product, images }: Props) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const discount = product.original_price && product.original_price > product.price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : null;

  const mainImage = images[selectedImage]?.image_url ?? null;

  function handleAddToCart() {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: images[0]?.image_url ?? "",
      quantity,
      stock: product.stock_quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", padding: "2rem 1rem 5rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Breadcrumb */}
        <nav style={{ color: "#a3a3a3", fontSize: "0.85rem", marginBottom: "1.5rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <a href="/" style={{ color: "#a3a3a3", textDecoration: "none" }}>Trang chủ</a>
          <span>/</span>
          <a href="/san-pham" style={{ color: "#a3a3a3", textDecoration: "none" }}>Sản phẩm</a>
          <span>/</span>
          <span style={{ color: "#e5e5e5" }}>{product.name}</span>
        </nav>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem", alignItems: "start" }}>
          {/* Gallery */}
          <div>
            {/* Main image */}
            <div style={{ background: "#111", borderRadius: "16px", overflow: "hidden", aspectRatio: "1", marginBottom: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #2a2a2a" }}>
              {mainImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mainImage} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <span style={{ fontSize: "5rem", color: "#333" }}>📱</span>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div style={{ display: "flex", gap: "0.5rem", overflowX: "auto", paddingBottom: "0.25rem" }}>
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(i)}
                    style={{
                      width: "64px", height: "64px", flexShrink: 0, borderRadius: "8px",
                      border: `2px solid ${i === selectedImage ? "#f5ef42" : "#2a2a2a"}`,
                      overflow: "hidden", background: "#111", cursor: "pointer", padding: 0,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.image_url} alt={`${product.name} ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            {/* Badges */}
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
              {product.is_hot && <span className="badge badge-hot">🔥 Hot</span>}
              {product.is_featured && <span className="badge badge-featured">⭐ Nổi bật</span>}
              {product.stock_quantity === 0 && <span className="badge badge-out">Hết hàng</span>}
            </div>

            <h1 style={{ color: "white", fontSize: "1.5rem", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.3 }}>
              {product.name}
            </h1>

            {/* Price */}
            <div style={{ marginBottom: "1.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                <span className="price-main" style={{ fontSize: "1.75rem" }}>{formatPrice(product.price)}</span>
                {product.original_price && product.original_price > product.price && (
                  <span className="price-original" style={{ fontSize: "1rem" }}>{formatPrice(product.original_price)}</span>
                )}
                {discount && (
                  <span className="badge badge-new">-{discount}%</span>
                )}
              </div>
            </div>

            {/* Specs */}
            <div style={{ background: "#111", borderRadius: "12px", padding: "1rem", marginBottom: "1.25rem", border: "1px solid #1a1a1a" }}>
              {[
                { label: "Thương hiệu", value: product.brand },
                { label: "Tình trạng", value: getConditionLabel(product.condition) },
                product.storage ? { label: "Dung lượng", value: product.storage } : null,
                product.color ? { label: "Màu sắc", value: product.color } : null,
                product.warranty ? { label: "Bảo hành", value: product.warranty } : null,
                { label: "Tồn kho", value: product.stock_quantity > 0 ? `Còn ${product.stock_quantity} máy` : "Hết hàng" },
              ].filter(Boolean).map((spec) => (
                <div key={spec!.label} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid #1a1a1a" }}>
                  <span style={{ color: "#a3a3a3", fontSize: "0.875rem" }}>{spec!.label}</span>
                  <span style={{ color: "#e5e5e5", fontSize: "0.875rem", fontWeight: 600 }}>{spec!.value}</span>
                </div>
              ))}
            </div>

            {/* Quantity + Add to cart */}
            {product.stock_quantity > 0 && (
              <div style={{ marginBottom: "1rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                  <span style={{ color: "#a3a3a3", fontSize: "0.875rem" }}>Số lượng:</span>
                  <div style={{ display: "flex", alignItems: "center", border: "1px solid #2a2a2a", borderRadius: "8px", overflow: "hidden" }}>
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} style={{ width: "36px", height: "36px", background: "#1a1a1a", color: "white", border: "none", cursor: "pointer", fontSize: "1.1rem" }}>−</button>
                    <span style={{ width: "40px", textAlign: "center", color: "white", fontWeight: 600 }}>{quantity}</span>
                    <button onClick={() => setQuantity(q => Math.min(product.stock_quantity, q + 1))} style={{ width: "36px", height: "36px", background: "#1a1a1a", color: "white", border: "none", cursor: "pointer", fontSize: "1.1rem" }}>+</button>
                  </div>
                </div>
                <button onClick={handleAddToCart} className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: "1rem" }}>
                  {added ? "✓ Đã thêm vào giỏ!" : "🛒 Thêm vào giỏ hàng"}
                </button>
              </div>
            )}

            {/* Contact buttons */}
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <a href="tel:0342220901" className="btn-secondary" style={{ flex: 1, justifyContent: "center" }}>
                📞 Gọi ngay
              </a>
              <a href="https://zalo.me/0342220901" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ flex: 1, justifyContent: "center" }}>
                💬 Zalo
              </a>
            </div>
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div style={{ marginTop: "3rem", background: "#111", borderRadius: "16px", padding: "1.5rem", border: "1px solid #1a1a1a" }}>
            <h2 style={{ color: "white", fontWeight: 700, fontSize: "1.2rem", marginBottom: "1rem", borderBottom: "1px solid #2a2a2a", paddingBottom: "0.75rem" }}>
              Mô tả sản phẩm
            </h2>
            <div style={{ color: "#a3a3a3", lineHeight: 1.8, fontSize: "0.95rem", whiteSpace: "pre-wrap" }}>
              {product.description}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
