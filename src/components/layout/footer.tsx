import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="lien-he"
      style={{
        background: "#111",
        borderTop: "1px solid #1a1a1a",
        paddingBottom: "70px", // space for mobile bottom bar
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "3rem 1rem 2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "2rem",
        }}
      >
        {/* Brand */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
              marginBottom: "0.75rem",
            }}
          >
            <span
              style={{ fontSize: "1.5rem", fontWeight: 900, color: "white" }}
            >
              Phone
            </span>
            <span
              style={{ fontSize: "1.5rem", fontWeight: 900, color: "#f5ef42" }}
            >
              27
            </span>
          </div>
          <p
            style={{
              color: "#a3a3a3",
              fontSize: "0.875rem",
              lineHeight: 1.6,
              marginBottom: "1rem",
            }}
          >
            Uy tín tạo nên thương hiệu. Chuyên mua bán, sửa chữa và trao đổi
            điện thoại chính hãng tại TP. HCM.
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <a
              href="https://zalo.me/0342220901"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "#0068ff", color: "white", padding: "0.5rem 1rem", borderRadius: "8px", textDecoration: "none", fontSize: "0.875rem", fontWeight: 700 }}
            >
              💬 Zalo
            </a>
            <a
              href="https://www.facebook.com/quy.trong.0803"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "#1877f2", color: "white", padding: "0.5rem 1rem", borderRadius: "8px", textDecoration: "none", fontSize: "0.875rem", fontWeight: 700 }}
            >
              📘 Facebook
            </a>
          </div>
        </div>

        {/* Products & Services */}
        <div>
          <h3
            style={{
              color: "#f5ef42",
              fontWeight: 700,
              fontSize: "0.875rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "1rem",
            }}
          >
            Sản phẩm
          </h3>
          <nav style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <Link
              href="/san-pham"
              style={{
                color: "#a3a3a3",
                textDecoration: "none",
                fontSize: "0.875rem",
              }}
            >
              Tất cả sản phẩm
            </Link>
            <Link
              href="/san-pham?brand=apple"
              style={{
                color: "#a3a3a3",
                textDecoration: "none",
                fontSize: "0.875rem",
              }}
            >
              iPhone
            </Link>
            <Link
              href="/san-pham?brand=samsung"
              style={{
                color: "#a3a3a3",
                textDecoration: "none",
                fontSize: "0.875rem",
              }}
            >
              Samsung
            </Link>
            <Link
              href="/san-pham?condition=new"
              style={{
                color: "#a3a3a3",
                textDecoration: "none",
                fontSize: "0.875rem",
              }}
            >
              Máy mới
            </Link>
          </nav>
        </div>

        {/* Services */}
        <div id="dich-vu">
          <h3
            style={{
              color: "#f5ef42",
              fontWeight: 700,
              fontSize: "0.875rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "1rem",
            }}
          >
            Dịch vụ
          </h3>
          <nav style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {[
              "Mua bán điện thoại",
              "Sửa chữa - bảo hành",
              "Thu cũ đổi mới",
              "Trao đổi điện thoại",
            ].map(s => (
              <span
                key={s}
                style={{ color: "#a3a3a3", fontSize: "0.875rem" }}
              >
                {s}
              </span>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h3
            style={{
              color: "#f5ef42",
              fontWeight: 700,
              fontSize: "0.875rem",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "1rem",
            }}
          >
            Liên hệ
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <p style={{ color: "#a3a3a3", fontSize: "0.875rem", lineHeight: 1.5 }}>
              📍 436A đường 3/2, Quận 10, TP. HCM
            </p>
            <a
              href="tel:0342220901"
              style={{
                color: "#f5ef42",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 700,
              }}
            >
              📞 034.222.0901
            </a>
            <p style={{ color: "#a3a3a3", fontSize: "0.875rem" }}>
              🕐 8:00 - 21:00 (T2 - CN)
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div
        style={{
          borderTop: "1px solid #1a1a1a",
          padding: "1.25rem 1rem",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#555", fontSize: "0.8rem" }}>
          © {new Date().getFullYear()} Phone27. Uy tín tạo nên thương hiệu.
        </p>
      </div>
    </footer>
  );
}
