export default function ContactSection() {
  return (
    <section id="lien-he" style={{ padding: "5rem 1rem", background: "#0a0a0a" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2 className="section-title">Liên hệ <span>Phone27</span></h2>
        <p className="section-subtitle">Sẵn sàng hỗ trợ bạn mọi lúc</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem",
          alignItems: "start",
        }}>
          {/* Contact info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { icon: "📍", label: "Địa chỉ", value: "436A đường 3/2, TP. Hồ Chí Minh" },
              { icon: "📞", label: "Điện thoại", value: "Quý Trọng - 034.222.0901" },
              { icon: "🕐", label: "Giờ làm việc", value: "8:00 - 20:00 hàng ngày (kể cả T7, CN)" },
            ].map(item => (
              <div
                key={item.label}
                className="card-hover"
                style={{ background: "#1a1a1a", borderRadius: "12px", padding: "1.25rem", display: "flex", gap: "1rem", alignItems: "center" }}
              >
                <div style={{ fontSize: "1.75rem", flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <p style={{ color: "#a3a3a3", fontSize: "0.75rem", marginBottom: "0.25rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>{item.label}</p>
                  <p style={{ color: "white", fontWeight: 600 }}>{item.value}</p>
                </div>
              </div>
            ))}

            {/* CTA buttons */}
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
              <a href="tel:0342220901" className="btn-primary" style={{ flex: 1, justifyContent: "center", minWidth: "140px" }}>
                📞 Gọi ngay
              </a>
              <a
                href="https://zalo.me/0342220901"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ flex: 1, justifyContent: "center", minWidth: "140px" }}
              >
                💬 Chat Zalo
              </a>
              <a
                href="https://www.facebook.com/quy.trong.0803"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{ flex: 1, justifyContent: "center", minWidth: "140px" }}
              >
                📘 Facebook
              </a>
            </div>

            {/* Highlight box */}
            <div style={{
              background: "rgba(245,239,66,0.05)",
              border: "1px solid rgba(245,239,66,0.2)",
              borderRadius: "12px",
              padding: "1rem 1.25rem",
            }}>
              <p style={{ color: "#f5ef42", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.25rem" }}>
                🚀 Thu mua tận nơi miễn phí
              </p>
              <p style={{ color: "#a3a3a3", fontSize: "0.85rem" }}>
                Hỗ trợ thu cũ đổi mới, định giá ngay tại nhà bạn trong nội thành HCM.
              </p>
            </div>
          </div>

          {/* Map placeholder */}
          <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid #2a2a2a" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4!2d106.6749!3d10.7769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ2JzM2LjgiTiAxMDbCsDQwJzI5LjYiRQ!5e0!3m2!1svi!2svn!4v1700000000000!5m2!1svi!2svn"
              width="100%"
              height="380"
              style={{ border: 0, display: "block", filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Phone27 Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
