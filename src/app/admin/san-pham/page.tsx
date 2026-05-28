"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (search) params.set("search", search);
      if (statusFilter) params.set("status", statusFilter);
      const res = await fetch(`/api/admin/products?${params}`);
      const data = await res.json();
      if (data.success) { setProducts(data.data || []); setTotal(data.total || 0); }
    } catch {}
    finally { setLoading(false); }
  }, [page, search, statusFilter]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Xóa sản phẩm "${name}"?`)) return;
    try {
      await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      fetchProducts();
    } catch {}
  };

  const handleToggleStatus = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    try {
      await fetch(`/api/admin/products/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: newStatus }) });
      fetchProducts();
    } catch {}
  };

  const totalPages = Math.ceil(total / 20);
  const thStyle = { color: "#666", fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase" as const, padding: "0.75rem 1rem", textAlign: "left" as const, borderBottom: "1px solid #1a1a1a" };
  const tdStyle = { padding: "0.75rem 1rem", color: "#e5e5e5", fontSize: "0.875rem", borderBottom: "1px solid #111", verticalAlign: "middle" as const };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1 style={{ color: "white", fontSize: "1.5rem", fontWeight: 800 }}>Sản phẩm</h1>
        <Link href="/admin/san-pham/moi" className="btn-primary">+ Thêm sản phẩm</Link>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <input className="input-dark" placeholder="Tìm kiếm..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} style={{ maxWidth: "280px" }} />
        <select className="input-dark" value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }} style={{ maxWidth: "160px" }}>
          <option value="">Tất cả trạng thái</option>
          <option value="active">Đang bán</option>
          <option value="inactive">Ẩn</option>
        </select>
      </div>

      <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", overflow: "hidden" }}>
        {loading ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "#666" }}>Đang tải...</div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Sản phẩm", "Thương hiệu", "Giá", "Tồn kho", "Trạng thái", "Nổi bật", "Thao tác"].map(h => <th key={h} style={thStyle}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr><td colSpan={7} style={{ ...tdStyle, textAlign: "center", color: "#666", padding: "3rem" }}>Không có sản phẩm</td></tr>
              ) : products.map(p => (
                <tr key={p.id}>
                  <td style={tdStyle}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <div style={{ width: "40px", height: "40px", background: "#1a1a1a", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1.2rem" }}>
                        {p.images?.[0]?.image_url ? <img src={p.images[0].image_url} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "6px" }} /> : "📱"}
                      </div>
                      <span style={{ fontWeight: 500, maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={tdStyle}>{p.brand}</td>
                  <td style={{ ...tdStyle, color: "#f5ef42", fontWeight: 600 }}>{formatPrice(p.price)}</td>
                  <td style={{ ...tdStyle, color: p.stock_quantity < 5 ? "#ef4444" : "#e5e5e5" }}>{p.stock_quantity}</td>
                  <td style={tdStyle}>
                    <button onClick={() => handleToggleStatus(p.id, p.status)} style={{ background: p.status === "active" ? "rgba(34,197,94,0.15)" : "rgba(107,114,128,0.15)", color: p.status === "active" ? "#22c55e" : "#6b7280", border: "none", padding: "0.2rem 0.6rem", borderRadius: "6px", fontSize: "0.75rem", fontWeight: 600, cursor: "pointer" }}>
                      {p.status === "active" ? "Đang bán" : "Ẩn"}
                    </button>
                  </td>
                  <td style={tdStyle}>
                    <span style={{ marginRight: "0.5rem" }}>{p.is_featured ? "⭐" : ""}</span>
                    <span>{p.is_hot ? "🔥" : ""}</span>
                  </td>
                  <td style={tdStyle}>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <Link href={`/admin/san-pham/${p.id}`} style={{ color: "#f5ef42", fontSize: "0.8rem", textDecoration: "none", padding: "0.3rem 0.6rem", border: "1px solid #f5ef42", borderRadius: "6px" }}>Sửa</Link>
                      <button onClick={() => handleDelete(p.id, p.name)} style={{ color: "#ef4444", fontSize: "0.8rem", background: "none", border: "1px solid #ef4444", borderRadius: "6px", padding: "0.3rem 0.6rem", cursor: "pointer" }}>Xóa</button>
                    </div>
                  </td>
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
