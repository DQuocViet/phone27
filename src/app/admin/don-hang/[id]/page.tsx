"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import type { Order, OrderItem } from "@/types";

const STATUS_OPTIONS = [
  { value: "pending", label: "Chờ xác nhận" },
  { value: "confirmed", label: "Đã xác nhận" },
  { value: "shipping", label: "Đang giao" },
  { value: "completed", label: "Hoàn thành" },
  { value: "cancelled", label: "Đã huỷ" },
];

const STATUS_COLORS: Record<string, string> = { pending: "#f5ef42", confirmed: "#3b82f6", shipping: "#8b5cf6", completed: "#22c55e", cancelled: "#ef4444" };

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingNote, setSavingNote] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch(`/api/admin/orders/${id}`)
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          setOrder(data.data);
          setItems(data.data.items || []);
          setStatus(data.data.status);
          setNote(data.data.internal_note || "");
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const showMsg = (text: string) => { setMsg(text); setTimeout(() => setMsg(""), 3000); };

  const handleSaveStatus = async () => {
    if (!order) return;
    if (status === "cancelled" && order.stock_deducted) {
      if (!confirm("Đơn này đã trừ kho. Huỷ đơn sẽ không tự hoàn kho. Tiếp tục?")) return;
    }
    setSavingStatus(true);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      const data = await res.json();
      if (data.success) { setOrder(o => o ? { ...o, status } : o); showMsg("Đã cập nhật trạng thái"); }
      else showMsg(data.error || "Lỗi");
    } catch { showMsg("Không thể kết nối"); }
    finally { setSavingStatus(false); }
  };

  const handleSaveNote = async () => {
    setSavingNote(true);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ internal_note: note }) });
      const data = await res.json();
      if (data.success) showMsg("Đã lưu ghi chú");
      else showMsg(data.error || "Lỗi");
    } catch { showMsg("Không thể kết nối"); }
    finally { setSavingNote(false); }
  };

  const thStyle = { color: "#666", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase" as const, padding: "0.75rem 1rem", textAlign: "left" as const, borderBottom: "1px solid #1a1a1a" };
  const tdStyle = { padding: "0.75rem 1rem", color: "#e5e5e5", fontSize: "0.875rem", borderBottom: "1px solid #111" };

  if (loading) return <div style={{ color: "#666", padding: "3rem", textAlign: "center" }}>Đang tải...</div>;
  if (!order) return <div style={{ color: "#ef4444", padding: "3rem", textAlign: "center" }}>Không tìm thấy đơn hàng</div>;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
        <button onClick={() => router.back()} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: "1.2rem" }}>←</button>
        <div>
          <h1 style={{ color: "white", fontSize: "1.5rem", fontWeight: 800 }}>{order.order_code}</h1>
          <p style={{ color: "#666", fontSize: "0.8rem" }}>{new Date(order.created_at).toLocaleString("vi-VN")}</p>
        </div>
      </div>

      {msg && <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid #22c55e", borderRadius: "8px", padding: "0.75rem 1rem", color: "#22c55e", marginBottom: "1rem", fontSize: "0.875rem" }}>{msg}</div>}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {/* Customer info */}
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Thông tin khách hàng</h3>
            {[
              { label: "Họ tên", value: order.customer_name },
              { label: "Điện thoại", value: order.customer_phone },
              { label: "Địa chỉ", value: order.customer_address },
              { label: "Ghi chú KH", value: order.customer_note || "—" },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: "flex", gap: "1rem", marginBottom: "0.6rem" }}>
                <span style={{ color: "#666", fontSize: "0.875rem", minWidth: "100px" }}>{label}:</span>
                <span style={{ color: "#e5e5e5", fontSize: "0.875rem" }}>{value}</span>
              </div>
            ))}
          </div>

          {/* Order items */}
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid #1a1a1a" }}>
              <h3 style={{ color: "white", fontWeight: 700 }}>Sản phẩm</h3>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {["Sản phẩm", "Đơn giá", "SL", "Thành tiền"].map(h => <th key={h} style={thStyle}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id}>
                    <td style={tdStyle}>{item.product_name}</td>
                    <td style={tdStyle}>{formatPrice(item.unit_price)}</td>
                    <td style={tdStyle}>{item.quantity}</td>
                    <td style={{ ...tdStyle, color: "#f5ef42", fontWeight: 600 }}>{formatPrice(item.subtotal)}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan={3} style={{ ...tdStyle, textAlign: "right", fontWeight: 700, color: "#a3a3a3" }}>Tổng cộng:</td>
                  <td style={{ ...tdStyle, color: "#f5ef42", fontWeight: 800, fontSize: "1rem" }}>{formatPrice(order.total_amount)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {/* Status */}
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Trạng thái đơn hàng</h3>
            <div style={{ marginBottom: "0.5rem" }}>
              <span style={{ background: `${STATUS_COLORS[order.status]}20`, color: STATUS_COLORS[order.status], padding: "0.25rem 0.75rem", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700 }}>
                {STATUS_OPTIONS.find(s => s.value === order.status)?.label}
              </span>
            </div>
            <select className="input-dark" value={status} onChange={e => setStatus(e.target.value)} style={{ marginTop: "0.75rem", marginBottom: "0.75rem" }}>
              {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
            {status === "cancelled" && order.stock_deducted && (
              <p style={{ color: "#f59e0b", fontSize: "0.8rem", marginBottom: "0.75rem", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: "6px", padding: "0.5rem" }}>
                ⚠️ Đơn đã trừ kho. Huỷ không hoàn kho tự động.
              </p>
            )}
            <button onClick={handleSaveStatus} disabled={savingStatus || status === order.status} className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
              {savingStatus ? "Đang lưu..." : "Cập nhật trạng thái"}
            </button>
          </div>

          {/* Internal note */}
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Ghi chú nội bộ</h3>
            <textarea className="input-dark" value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Ghi chú cho nhân viên..." style={{ resize: "none", marginBottom: "0.75rem" }} />
            <button onClick={handleSaveNote} disabled={savingNote} className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
              {savingNote ? "Đang lưu..." : "Lưu ghi chú"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
