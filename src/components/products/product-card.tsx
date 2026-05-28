import Link from "next/link";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

type ProductCardProps = {
  product: Product & { first_image?: string };
};

export default function ProductCard({ product }: ProductCardProps) {
  const discount =
    product.original_price
      ? Math.round((1 - product.price / product.original_price) * 100)
      : 0;

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      style={{ textDecoration: "none", display: "block" }}
    >
      <div
        className="card-hover"
        style={{
          background: "#1a1a1a",
          borderRadius: "12px",
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", paddingTop: "75%", background: "#111" }}>
          {product.first_image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.first_image}
              alt={product.name}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #1a1a1a, #111)",
                color: "#333",
                fontSize: "3rem",
              }}
            >
              📱
            </div>
          )}

          {/* Badges */}
          <div
            style={{
              position: "absolute",
              top: "8px",
              left: "8px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {product.is_hot && (
              <span className="badge badge-hot">🔥 Hot</span>
            )}
            {product.stock_quantity === 0 && (
              <span className="badge badge-out">Hết hàng</span>
            )}
            {discount >= 5 && (
              <span className="badge badge-new">-{discount}%</span>
            )}
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: "0.75rem" }}>
          <p
            style={{
              color: "#a3a3a3",
              fontSize: "0.7rem",
              marginBottom: "0.25rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {product.brand}
          </p>
          <h3
            className="line-clamp-2"
            style={{
              color: "#e5e5e5",
              fontSize: "0.9rem",
              fontWeight: 600,
              marginBottom: "0.5rem",
              lineHeight: 1.4,
            }}
          >
            {product.name}
          </h3>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              flexWrap: "wrap",
              marginBottom: "0.75rem",
            }}
          >
            <span className="price-main">{formatPrice(product.price)}</span>
            {product.original_price && (
              <span className="price-original">
                {formatPrice(product.original_price)}
              </span>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                color: product.stock_quantity > 0 ? "#22c55e" : "#666",
              }}
            >
              {product.stock_quantity > 0
                ? `Còn ${product.stock_quantity} máy`
                : "Hết hàng"}
            </span>
            <span
              style={{
                background: "#f5ef42",
                color: "#0a0a0a",
                fontSize: "0.75rem",
                fontWeight: 700,
                padding: "0.2rem 0.6rem",
                borderRadius: "6px",
              }}
            >
              Xem
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
