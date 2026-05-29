export default function HeroSection() {
  return (
    <section style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0a 0%, #111 40%, #1a1200 70%, #0a0a0a 100%)",
      display: "flex",
      alignItems: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative glow blobs */}
      <div style={{ position: "absolute", top: "20%", left: "10%", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(245,239,66,0.08) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "5%", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(245,239,66,0.05) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

      {/* Grid pattern overlay */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(245,239,66,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,239,66,0.03) 1px, transparent 1px)", backgroundSize: "50px 50px", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1rem", position: "relative", zIndex: 1, width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>

          {/* Left: text content */}
          <div>
            {/* Brand badge */}
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(245,239,66,0.1)", border: "1px solid rgba(245,239,66,0.3)", borderRadius: "100px", padding: "0.4rem 1rem", marginBottom: "1.5rem" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#f5ef42", display: "inline-block" }}></span>
              <span style={{ color: "#f5ef42", fontSize: "0.8rem", fontWeight: 600 }}>UY TÍN • CHẤT LƯỢNG • TẬN TÂM</span>
            </div>

            {/* Logo / Brand name */}
            <h1 style={{ marginBottom: "0.5rem", lineHeight: 1 }}>
              <span style={{ fontSize: "clamp(3rem, 8vw, 5rem)", fontWeight: 900, color: "white", letterSpacing: "-0.04em", display: "block" }}>Phone</span>
              <span style={{ fontSize: "clamp(3rem, 8vw, 5rem)", fontWeight: 900, color: "#f5ef42", letterSpacing: "-0.04em", display: "block", textShadow: "0 0 40px rgba(245,239,66,0.4)" }}>27</span>
            </h1>

            {/* Slogan */}
            <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.3rem)", color: "#a3a3a3", fontStyle: "italic", marginBottom: "1rem", borderLeft: "3px solid #f5ef42", paddingLeft: "1rem" }}>
              &ldquo;Uy tín tạo nên thương hiệu&rdquo;
            </p>

            {/* Services tagline */}
            <p style={{ color: "#e5e5e5", fontSize: "1rem", marginBottom: "2rem", lineHeight: 1.6 }}>
              Chuyên <strong style={{ color: "#f5ef42" }}>mua bán – sửa chữa – trao đổi</strong> điện thoại.<br />
              Thu cũ đổi mới trợ giá cao. Hỗ trợ tận nơi nội thành HCM.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2rem" }}>
              <a href="/san-pham" className="btn-primary" style={{ fontSize: "1rem" }}>
                🛍️ Xem sản phẩm
              </a>
              <a href="https://zalo.me/0342220901" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ fontSize: "1rem" }}>
                💬 Chat Zalo
              </a>
              <a href="https://www.facebook.com/quy.trong.0803" target="_blank" rel="noopener noreferrer" style={{ fontSize: "1rem", background: "#1877f2", color: "white", fontWeight: 700, padding: "0.75rem 1.5rem", borderRadius: "8px", display: "inline-flex", alignItems: "center", gap: "0.5rem", textDecoration: "none", transition: "all 0.2s" }}>
                📘 Facebook
              </a>
              <a href="tel:0342220901" className="btn-ghost" style={{ fontSize: "1rem" }}>
                📞 034.222.0901
              </a>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: "2rem" }}>
              {[
                { num: "500+", label: "Khách hài lòng" },
                { num: "100%", label: "Bảo hành uy tín" },
              ].map(stat => (
                <div key={stat.label}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#f5ef42" }}>{stat.num}</div>
                  <div style={{ fontSize: "0.75rem", color: "#a3a3a3" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: phone mockup visual */}
          <div className="hidden md:flex" style={{ justifyContent: "center", alignItems: "center", position: "relative" }}>
            {/* Outer glow ring */}
            <div style={{ position: "absolute", width: "350px", height: "350px", borderRadius: "50%", border: "1px solid rgba(245,239,66,0.1)", background: "radial-gradient(circle, rgba(245,239,66,0.05) 0%, transparent 70%)" }} className="animate-pulse-glow" />
            {/* Phone illustration with CSS */}
            <div className="animate-float" style={{ position: "relative", zIndex: 1 }}>
              {/* Phone frame */}
              <div style={{
                width: "220px", height: "440px", background: "linear-gradient(145deg, #2a2a2a, #1a1a1a)",
                borderRadius: "36px", border: "2px solid #333",
                boxShadow: "0 0 60px rgba(245,239,66,0.15), inset 0 1px 0 rgba(255,255,255,0.05)",
                display: "flex", flexDirection: "column", overflow: "hidden",
                position: "relative",
              }}>
                {/* Screen */}
                <div style={{ flex: 1, background: "linear-gradient(160deg, #0d0d0d 0%, #1a1200 50%, #0d0d0d 100%)", margin: "8px", borderRadius: "28px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem" }}>
                  <span style={{ fontSize: "3rem" }}>📱</span>
                  <span style={{ fontSize: "1.2rem", fontWeight: 900, color: "#f5ef42" }}>Phone27</span>
                  <span style={{ fontSize: "0.7rem", color: "#666", textAlign: "center", padding: "0 1rem" }}>Uy tín tạo nên thương hiệu</span>
                </div>
                {/* Home indicator */}
                <div style={{ height: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: "80px", height: "4px", background: "#333", borderRadius: "2px" }} />
                </div>
              </div>
              {/* Side buttons */}
              <div style={{ position: "absolute", right: "-4px", top: "100px", width: "4px", height: "40px", background: "#2a2a2a", borderRadius: "2px" }} />
              <div style={{ position: "absolute", right: "-4px", top: "155px", width: "4px", height: "60px", background: "#2a2a2a", borderRadius: "2px" }} />
            </div>

            {/* Floating badges */}
            <div style={{ position: "absolute", top: "10%", right: "5%", background: "rgba(245,239,66,0.1)", border: "1px solid rgba(245,239,66,0.3)", borderRadius: "8px", padding: "0.5rem 0.75rem", fontSize: "0.75rem", color: "#f5ef42", fontWeight: 700 }}>
              ✓ Bảo hành uy tín
            </div>
            <div style={{ position: "absolute", bottom: "15%", left: "5%", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: "8px", padding: "0.5rem 0.75rem", fontSize: "0.75rem", color: "#22c55e", fontWeight: 700 }}>
              🏆 Trợ giá cao
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", color: "#444", fontSize: "0.8rem", textAlign: "center" }}>
        <div style={{ animation: "float 2s ease-in-out infinite" }}>↓</div>
      </div>
    </section>
  );
}
