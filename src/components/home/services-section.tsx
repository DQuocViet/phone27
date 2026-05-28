export default function ServicesSection() {
  const services = [
    { icon: "📱", title: "Mua bán điện thoại", desc: "iPhone, Samsung, OPPO các loại" },
    { icon: "🔄", title: "Thu cũ đổi mới", desc: "Trợ giá cao, hỗ trợ tận nơi" },
    { icon: "🔧", title: "Sửa chữa điện thoại", desc: "Nhanh chóng, uy tín, bảo hành" },
    { icon: "🔋", title: "Thay pin", desc: "Pin chính hãng, bảo hành 6 tháng" },
    { icon: "🖥️", title: "Thay màn hình", desc: "Màn Original, Super AMOLED" },
    { icon: "💎", title: "Thay mặt kính", desc: "Kính cường lực, mặt kính zin" },
    { icon: "⚙️", title: "Fix main", desc: "Sửa main iPhone, Samsung, MacBook" },
    { icon: "💰", title: "Thu mua iPhone bể vỡ", desc: "Giá cao, thanh toán ngay" },
  ];

  return (
    <section id="dich-vu" style={{ padding: "5rem 1rem", background: "#111" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 className="section-title">Dịch vụ của <span>Phone27</span></h2>
        <p className="section-subtitle">Đa dạng dịch vụ, chuyên nghiệp, uy tín</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
          {services.map((s) => (
            <div key={s.title} className="card-hover" style={{ background: "#1a1a1a", borderRadius: "12px", padding: "1.5rem", textAlign: "center" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>{s.icon}</div>
              <h3 style={{ color: "#f5ef42", fontWeight: 700, marginBottom: "0.5rem", fontSize: "1rem" }}>{s.title}</h3>
              <p style={{ color: "#a3a3a3", fontSize: "0.875rem", lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
