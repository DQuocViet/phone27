"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { formatPrice, validatePhone } from "@/lib/utils";

type View = "cart" | "checkout" | "success";

export default function CartPage() {
  const { items, total, updateQuantity, removeItem, clearCart } = useCart();
  const [view, setView] = useState<View>("cart");
  const [orderCode, setOrderCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ customer_name: "", customer_phone: "", customer_address: "", customer_note: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.customer_name.trim()) { setError("Vui lòng nhập họ tên"); return; }
    if (!form.customer_phone.trim() || !validatePhone(form.customer_phone)) { setError("Số điện thoại không hợp lệ"); return; }
    if (!form.customer_address.trim()) { setError("Vui lòng nhập địa chỉ"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: items.map(i => ({ product_id: i.productId, quantity: i.quantity })) }),
      });
      const data = await res.json();
      if (data.success) { setOrderCode(data.data.order_code); clearCart(); setView("success"); }
      else setError(data.error || "Có lỗi xảy ra");
    } catch { setError("Không thể kết nối. Vui lòng thử lại."); }
    finally { setLoading(false); }
  };

  if (view === "success") {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ textAlign: "center", maxWidth: "400px" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>✅</div>
          <h2 style={{ color: "#f5ef42", fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem" }}>Đặt hàng thành công!</h2>
          <p style={{ color: "#a3a3a3", marginBottom: "1rem" }}>Mã đơn hàng của bạn:</p>
          <div style={{ background: "#1a1a1a", border: "1px solid #f5ef42", borderRadius: "8px", padding: "1rem", fontSize: "1.3rem", fontWeight: 800, color: "#f5ef42", marginBottom: "1.5rem", letterSpacing: "0.1em" }}>{orderCode}</div>
          <p style={{ color: "#a3a3a3", marginBottom: "2rem", fontSize: "0.875rem" }}>Shop sẽ liên hệ xác nhận trong thời gian sớm nhất. Cảm ơn bạn đã tin tưởng Phone27!</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
            <a href="/san-pham" className="btn-primary">Tiếp tục mua sắm</a>
            <a href="tel:0342220901" className="btn-secondary">Gọi shop</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", padding: "2rem 1rem 5rem" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <h1 style={{ color: "white", fontSize: "1.75rem", fontWeight: 800, marginBottom: "2rem" }}>
          {view === "cart" ? "🛒 Giỏ hàng" : "📝 Thông tin đặt hàng"}
        </h1>

        {view === "cart" ? (
          items.length === 0 ? (
            <div style={{ textAlign: "center", color: "#a3a3a3", padding: "5rem 0" }}>
              <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🛒</div>
              <p style={{ marginBottom: "1.5rem" }}>Giỏ hàng đang trống</p>
              <Link href="/san-pham" className="btn-primary">Xem sản phẩm</Link>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "2rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {items.map(item => (
                  <div key={item.productId} className="card-hover" style={{ background: "#1a1a1a", borderRadius: "12px", padding: "1rem", display: "flex", gap: "1rem", alignItems: "center" }}>
                    <div style={{ width: "80px", height: "80px", background: "#111", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", flexShrink: 0 }}>
                      {item.image ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }} /> : "📱"}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: "#e5e5e5", fontWeight: 600, marginBottom: "0.25rem" }}>{item.name}</p>
                      <p style={{ color: "#f5ef42", fontWeight: 700 }}>{formatPrice(item.price)}</p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} style={{ width: "28px", height: "28px", background: "#333", border: "none", borderRadius: "6px", color: "white", cursor: "pointer", fontSize: "1rem" }}>−</button>
                      <span style={{ color: "white", minWidth: "24px", textAlign: "center" }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} disabled={item.quantity >= item.stock} style={{ width: "28px", height: "28px", background: "#333", border: "none", borderRadius: "6px", color: "white", cursor: "pointer", fontSize: "1rem" }}>+</button>
                    </div>
                    <button onClick={() => removeItem(item.productId)} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: "1.2rem", padding: "0.25rem" }}>🗑️</button>
                  </div>
                ))}
              </div>
              <div style={{ background: "#1a1a1a", borderRadius: "12px", padding: "1.5rem", height: "fit-content", border: "1px solid #2a2a2a" }}>
                <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Tổng đơn hàng</h3>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid #2a2a2a" }}>
                  <span style={{ color: "#a3a3a3" }}>Tạm tính</span>
                  <span style={{ color: "white", fontWeight: 600 }}>{formatPrice(total)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                  <span style={{ color: "#a3a3a3" }}>Tổng cộng</span>
                  <span style={{ color: "#f5ef42", fontWeight: 800, fontSize: "1.2rem" }}>{formatPrice(total)}</span>
                </div>
                <button onClick={() => setView("checkout")} className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>Đặt hàng ngay →</button>
                <p style={{ color: "#666", fontSize: "0.75rem", textAlign: "center", marginTop: "0.75rem" }}>Shop sẽ liên hệ xác nhận</p>
              </div>
            </div>
          )
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "2rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ background: "#1a1a1a", borderRadius: "12px", padding: "1.5rem", border: "1px solid #2a2a2a" }}>
                <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1.25rem" }}>Thông tin người nhận</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {[
                    { label: "Họ và tên *", key: "customer_name", placeholder: "Nguyễn Văn A", type: "input" },
                    { label: "Số điện thoại *", key: "customer_phone", placeholder: "0912 345 678", type: "input" },
                    { label: "Địa chỉ *", key: "customer_address", placeholder: "Số nhà, đường, phường, quận, thành phố", type: "input" },
                  ].map(({ label, key, placeholder }) => (
                    <div key={key}>
                      <label style={{ color: "#a3a3a3", fontSize: "0.85rem", marginBottom: "0.4rem", display: "block" }}>{label}</label>
                      <input className="input-dark" placeholder={placeholder} value={form[key as keyof typeof form]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
                    </div>
                  ))}
                  <div>
                    <label style={{ color: "#a3a3a3", fontSize: "0.85rem", marginBottom: "0.4rem", display: "block" }}>Ghi chú</label>
                    <textarea className="input-dark" placeholder="Yêu cầu đặc biệt..." value={form.customer_note} onChange={e => setForm(f => ({ ...f, customer_note: e.target.value }))} rows={3} style={{ resize: "none" }} />
                  </div>
                </div>
              </div>
              {error && <p style={{ color: "#ef4444", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "0.75rem", fontSize: "0.875rem" }}>{error}</p>}
            </div>
            <div style={{ height: "fit-content" }}>
              <div style={{ background: "#1a1a1a", borderRadius: "12px", padding: "1.5rem", border: "1px solid #2a2a2a", marginBottom: "1rem" }}>
                <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Đơn hàng ({items.length} sản phẩm)</h3>
                {items.map(item => (
                  <div key={item.productId} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span style={{ color: "#a3a3a3", fontSize: "0.875rem" }}>{item.name} x{item.quantity}</span>
                    <span style={{ color: "white", fontSize: "0.875rem", fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid #2a2a2a", marginTop: "1rem", paddingTop: "1rem", display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#a3a3a3" }}>Tổng cộng</span>
                  <span style={{ color: "#f5ef42", fontWeight: 800, fontSize: "1.1rem" }}>{formatPrice(total)}</span>
                </div>
              </div>
              <button type="button" onClick={() => setView("cart")} className="btn-ghost" style={{ width: "100%", justifyContent: "center", marginBottom: "0.75rem" }}>← Quay lại giỏ hàng</button>
              <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                {loading ? "Đang xử lý..." : "✅ Xác nhận đặt hàng"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
