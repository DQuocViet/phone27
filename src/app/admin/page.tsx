import { getCloudflareContext } from "@opennextjs/cloudflare";
import { getAuthFromCookies } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Order, Product } from "@/types";

const STATUS_LABELS: Record<string, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  completed: "Hoàn thành",
  cancelled: "Đã huỷ",
};

const STATUS_COLORS: Record<string, string> = {
  pending: "#f5ef42",
  confirmed: "#3b82f6",
  shipping: "#8b5cf6",
  completed: "#22c55e",
  cancelled: "#ef4444",
};

export default async function AdminDashboard() {
  const auth = await getAuthFromCookies();
  if (!auth) redirect("/admin/login");

  const { env } = await getCloudflareContext();

  const [totalProducts, totalOrders, pendingOrders, lowStock, recentOrders, lowStockProducts] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) as count FROM products WHERE deleted_at IS NULL AND status='active'").first<{ count: number }>(),
    env.DB.prepare("SELECT COUNT(*) as count FROM orders").first<{ count: number }>(),
    env.DB.prepare("SELECT COUNT(*) as count FROM orders WHERE status='pending'").first<{ count: number }>(),
    env.DB.prepare("SELECT COUNT(*) as count FROM products WHERE stock_quantity < 5 AND deleted_at IS NULL AND status='active'").first<{ count: number }>(),
    env.DB.prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 10").all<Order>(),
    env.DB.prepare("SELECT id, name, brand, stock_quantity FROM products WHERE stock_quantity < 5 AND deleted_at IS NULL AND status='active' ORDER BY stock_quantity ASC LIMIT 10").all<Product>(),
  ]);

  const stats = [
    { label: "Tổng sản phẩm", value: totalProducts?.count ?? 0, color: "#3b82f6", icon: "📱" },
    { label: "Tổng đơn hàng", value: totalOrders?.count ?? 0, color: "#22c55e", icon: "📦" },
    { label: "Đơn mới", value: pendingOrders?.count ?? 0, color: "#f5ef42", icon: "🔔" },
    { label: "Sắp hết hàng", value: lowStock?.count ?? 0, color: "#ef4444", icon: "⚠️" },
  ];

  const thStyle = { color: "#666", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase" as const, padding: "0.75rem 1rem", textAlign: "left" as const, borderBottom: "1px solid #1a1a1a" };
  const tdStyle = { padding: "0.75rem 1rem", color: "#e5e5e5", fontSize: "0.875rem", borderBottom: "1px solid #111" };

  return (
    <div>
      <h1 style={{ color: "white", fontSize: "1.5rem", fontWeight: 800, marginBottom: "1.75rem" }}>Dashboard</h1>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ color: "#666", fontSize: "0.8rem", marginBottom: "0.4rem" }}>{s.label}</p>
                <p style={{ color: s.color, fontSize: "2rem", fontWeight: 800 }}>{s.value}</p>
              </div>
              <span style={{ fontSize: "1.5rem" }}>{s.icon}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem" }}>
        {/* Recent orders */}
        <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" }}>
          <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid #1a1a1a", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ color: "white", fontWeight: 700, fontSize: "1rem" }}>Đơn hàng gần đây</h2>
            <Link href="/admin/don-hang" style={{ color: "#f5ef42", fontSize: "0.8rem", textDecoration: "none" }}>Xem tất cả →</Link>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Mã đơn", "Khách hàng", "Tổng tiền", "Trạng thái"].map(h => <th key={h} style={thStyle}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {(recentOrders.results as Order[] || []).map(order => (
                <tr key={order.id}>
                  <td style={tdStyle}>
                    <Link href={`/admin/don-hang/${order.id}`} style={{ color: "#f5ef42", textDecoration: "none", fontWeight: 600 }}>{order.order_code}</Link>
                  </td>
                  <td style={tdStyle}>{order.customer_name}</td>
                  <td style={{ ...tdStyle, fontWeight: 600 }}>{formatPrice(order.total_amount)}</td>
                  <td style={tdStyle}>
                    <span style={{ background: `${STATUS_COLORS[order.status]}20`, color: STATUS_COLORS[order.status], padding: "0.2rem 0.6rem", borderRadius: "6px", fontSize: "0.75rem", fontWeight: 600 }}>
                      {STATUS_LABELS[order.status] || order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Low stock */}
        <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" }}>
          <div style={{ padding: "1rem 1.25rem", borderBottom: "1px solid #1a1a1a" }}>
            <h2 style={{ color: "white", fontWeight: 700, fontSize: "1rem" }}>⚠️ Sắp hết hàng</h2>
          </div>
          <div style={{ padding: "0.5rem" }}>
            {(lowStockProducts.results || []).length === 0 ? (
              <p style={{ color: "#666", padding: "1rem", textAlign: "center", fontSize: "0.875rem" }}>Không có sản phẩm nào</p>
            ) : (lowStockProducts.results as Product[] || []).map(p => (
              <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.65rem 0.75rem", borderRadius: "8px" }}>
                <div>
                  <p style={{ color: "#e5e5e5", fontSize: "0.85rem", fontWeight: 500 }}>{p.name}</p>
                  <p style={{ color: "#666", fontSize: "0.75rem" }}>{p.brand}</p>
                </div>
                <span style={{ background: p.stock_quantity === 0 ? "rgba(239,68,68,0.15)" : "rgba(245,239,66,0.15)", color: p.stock_quantity === 0 ? "#ef4444" : "#f5ef42", padding: "0.2rem 0.6rem", borderRadius: "6px", fontSize: "0.8rem", fontWeight: 700 }}>
                  {p.stock_quantity} còn
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
