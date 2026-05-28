import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div style={{
      background: "#0a0a0a",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem 1rem",
    }}>
      <div style={{ textAlign: "center", maxWidth: "400px" }}>
        <div style={{ fontSize: "5rem", marginBottom: "1rem" }}>📱</div>
        <h1 style={{ color: "white", fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem" }}>
          Sản phẩm <span style={{ color: "#f5ef42" }}>không tìm thấy</span>
        </h1>
        <p style={{ color: "#a3a3a3", marginBottom: "2rem", lineHeight: 1.6 }}>
          Sản phẩm này không tồn tại hoặc đã được gỡ khỏi cửa hàng. Hãy xem các sản phẩm khác của chúng tôi.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/san-pham" className="btn-primary">
            🛍️ Xem sản phẩm
          </Link>
          <a href="tel:0342220901" className="btn-ghost">
            📞 Gọi tư vấn
          </a>
        </div>
      </div>
    </div>
  );
}
