export default function WhyChooseUs() {
  const reasons = [
    { icon: "🏆", title: "Uy tín, chất lượng, tận tâm", desc: "Phone27 cam kết mang đến dịch vụ uy tín, sản phẩm chất lượng và hỗ trợ tận tâm nhất" },
    { icon: "✅", title: "Sản phẩm chính hãng", desc: "Tất cả sản phẩm đều có nguồn gốc rõ ràng, được kiểm tra kỹ trước khi bán" },
    { icon: "🛡️", title: "Bảo hành uy tín, hỗ trợ hết mình", desc: "Cam kết bảo hành theo đúng thỏa thuận, hỗ trợ 24/7 mọi vấn đề phát sinh" },
    { icon: "💲", title: "Giá cạnh tranh, không chặt chém", desc: "Giá niêm yết rõ ràng, minh bạch. Cam kết giá tốt nhất thị trường" },
    { icon: "🏠", title: "Hỗ trợ thu cũ tận nơi miễn phí", desc: "Đội ngũ hỗ trợ thu mua tận nơi trong nội thành HCM, tiết kiệm thời gian của bạn" },
    { icon: "⚡", title: "Sửa chữa nhanh, cam kết chất lượng", desc: "Kỹ thuật viên lành nghề, sửa chữa nhanh chóng và cam kết chất lượng dài hạn" },
  ];

  return (
    <section style={{ padding: "5rem 1rem", background: "#111" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 className="section-title">Tại sao chọn <span>Phone27?</span></h2>
        <p className="section-subtitle">Chúng tôi cam kết mang đến trải nghiệm tốt nhất cho bạn</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.25rem",
        }}>
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className="card-hover"
              style={{
                background: "#1a1a1a",
                borderRadius: "12px",
                padding: "1.5rem",
                display: "flex",
                gap: "1rem",
                alignItems: "flex-start",
                borderLeft: i % 2 === 0 ? "3px solid #f5ef42" : "3px solid #2a2a2a",
              }}
            >
              <div style={{ fontSize: "2rem", flexShrink: 0, lineHeight: 1 }}>{reason.icon}</div>
              <div>
                <h3 style={{ color: "white", fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.4rem" }}>
                  {reason.title}
                </h3>
                <p style={{ color: "#a3a3a3", fontSize: "0.85rem", lineHeight: 1.6 }}>
                  {reason.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
