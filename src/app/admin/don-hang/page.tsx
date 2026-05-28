"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

const STATUS_LABELS: Record<string, string> = { pending: "Chờ xác nhận", confirmed: "Đã xác nhận", shipping: "Đang giao", completed: "Hoàn thành", cancelled: "Đã huỷ" };
const STATUS_COLORS: Record<string, string> = { pending: "#f5ef42", confirmed: "#3b82f6", shipping: "#8b5cf6", completed: "#22c55e", cancelled: "#ef4444" };

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (statusFilter) params.set("status", statusFilter);
      const res = await fetch(`/api/admin/orders?${params}`);
      const data = await res.json();
      if (data.success) { setOrders(data.data || []); setTotal(data.total || 0); }
    } catch {}
    finally { setLoading(false); }
  }, [page, statusFilter]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const totalPages = Math.ceil(total / 20);

  const thStyle = { color: "#666", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase" as const, padding: "0.75rem 1rem", textAlign: "left" as const, borderBottom: "1px solid #1a1a1a" };
  const tdStyle = { padding: "0.75rem 1rem", color: "#e5e5e5", fontSize: "0.875rem", borderBottom: "1px solid #111" };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1 style={{ color: "white", fontSize: "1.5rem", fontWeight: 800 }}>Đơn hàng</h1>
        <span style={{ color: "#666", fontSize: "0.875rem" }}>Tổng: {total} đơn</span>
      </div>

      <div style={{ marginBottom: "1.25rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {[{ value: "", label: "Tất cả" }, ...Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }))].map(s => (
            <button key={s.value} onClick={() => { setStatusFilter(s.value); setPage(1); }} style={{ padding: "0.4rem 0.9rem", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600, background: statusFilter === s.value ? "#f5ef42" : "#1a1a1a", color: statusFilter === s.value ? "#0a0a0a" : "#a3a3a3", transition: "all 0.15s" }}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "#666" }}>Đang tải...</div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Mã đơn", "Khách hàng", "SĐT", "Tổng tiền", "Trạng thái", "Ngày đặt"].map(h => <th key={h} style={thStyle}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan={6} style={{ ...tdStyle, textAlign: "center", color: "#666", padding: "3rem" }}>Không có đơn hàng</td></tr>
              ) : orders.map(order => (
                <tr key={order.id} style={{ cursor: "pointer" }}>
                  <td style={tdStyle}>
                    <Link href={`/admin/don-hang/${order.id}`} style={{ color: "#f5ef42", textDecoration: "none", fontWeight: 600 }}>{order.order_code}</Link>
                  </td>
                  <td style={tdStyle}>{order.customer_name}</td>
                  <td style={tdStyle}>{order.customer_phone}</td>
                  <td style={{ ...tdStyle, fontWeight: 600 }}>{formatPrice(order.total_amount)}</td>
                  <td style={tdStyle}>
                    <span style={{ background: `${STATUS_COLORS[order.status]}20`, color: STATUS_COLORS[order.status], padding: "0.2rem 0.6rem", borderRadius: "6px", fontSize: "0.75rem", fontWeight: 600 }}>
                      {STATUS_LABELS[order.status] || order.status}
                    </span>
                  </td>
                  <td style={{ ...tdStyle, color: "#666", fontSize: "0.8rem" }}>{new Date(order.created_at).toLocaleDateString("vi-VN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {totalPages > 1 && (
        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", marginTop: "1.25rem" }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost" style={{ padding: "0.4rem 0.8rem" }}>←</button>
          <span style={{ color: "#a3a3a3", display: "flex", alignItems: "center", fontSize: "0.875rem" }}>{page} / {totalPages}</span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-ghost" style={{ padding: "0.4rem 0.8rem" }}>→</button>
        </div>
      )}
    </div>
  );
}
