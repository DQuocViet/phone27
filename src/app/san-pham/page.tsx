"use client";
import { useState, useEffect, useCallback } from "react";
import ProductCard from "@/components/products/product-card";

const BRANDS = ["Apple", "Samsung", "OPPO", "Xiaomi", "Vivo"];
const SORT_OPTIONS = [
  { value: "newest", label: "Mới nhất" },
  { value: "price_asc", label: "Giá thấp → cao" },
  { value: "price_desc", label: "Giá cao → thấp" },
];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        search, brand, sort, page: String(page), limit: "12",
        ...(minPrice && { min_price: minPrice }),
        ...(maxPrice && { max_price: maxPrice }),
      });
      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      if (data.success) {
        setProducts(data.data);
        setTotal(data.total);
        setTotalPages(data.totalPages);
      }
    } finally {
      setLoading(false);
    }
  }, [search, brand, sort, minPrice, maxPrice, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  // Reset page when filters change
  useEffect(() => { setPage(1); }, [search, brand, sort, minPrice, maxPrice]);

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", padding: "2rem 1rem 5rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h1 style={{ color: "white", fontSize: "2rem", fontWeight: 800, marginBottom: "0.5rem" }}>
          Sản phẩm <span style={{ color: "#f5ef42" }}>Phone27</span>
        </h1>
        <p style={{ color: "#a3a3a3", marginBottom: "2rem" }}>{total} sản phẩm</p>

        {/* Filters */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2rem", padding: "1rem", background: "#111", borderRadius: "12px", border: "1px solid #1a1a1a" }}>
          <input
            className="input-dark"
            placeholder="🔍 Tìm kiếm sản phẩm..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ minWidth: "200px", flex: 1 }}
          />
          <select className="input-dark" value={brand} onChange={e => setBrand(e.target.value)} style={{ minWidth: "140px" }}>
            <option value="">Tất cả hãng</option>
            {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <select className="input-dark" value={sort} onChange={e => setSort(e.target.value)} style={{ minWidth: "160px" }}>
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <input className="input-dark" placeholder="Giá từ" type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)} style={{ width: "120px" }} />
          <input className="input-dark" placeholder="Đến" type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} style={{ width: "120px" }} />
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} style={{ height: "320px", borderRadius: "12px", background: "linear-gradient(90deg, #1a1a1a 25%, #222 50%, #1a1a1a 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: "center", color: "#a3a3a3", padding: "5rem 0" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🔍</div>
            <p>Không tìm thấy sản phẩm phù hợp</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
            {products.map((product: any) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "2rem" }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost" style={{ padding: "0.5rem 1rem" }}>← Trước</button>
            <span style={{ color: "#a3a3a3", display: "flex", alignItems: "center", padding: "0 1rem" }}>Trang {page}/{totalPages}</span>
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-ghost" style={{ padding: "0.5rem 1rem" }}>Sau →</button>
          </div>
        )}
      </div>
    </div>
  );
}
