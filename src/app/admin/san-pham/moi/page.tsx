"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { slugify } from "@/lib/utils";

const CONDITIONS = [{ value: "new", label: "Mới 100%" }, { value: "like-new", label: "Like New" }, { value: "good", label: "Đẹp 99%" }, { value: "fair", label: "Đẹp 95%" }];
const BRANDS = ["Apple", "Samsung", "Xiaomi", "OPPO", "Vivo", "Realme", "OnePlus", "Nokia", "Khác"];

type FormData = {
  name: string; slug: string; brand: string; model: string; storage: string; color: string;
  condition: string; price: string; original_price: string; stock_quantity: string;
  warranty: string; description: string; status: string; is_featured: boolean; is_hot: boolean;
};

export default function CreateProductPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>({ name: "", slug: "", brand: "Apple", model: "", storage: "", color: "", condition: "new", price: "", original_price: "", stock_quantity: "1", warranty: "12 tháng", description: "", status: "active", is_featured: false, is_hot: false });
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (key: keyof FormData, value: string | boolean) => setForm(f => ({ ...f, [key]: value }));

  const handleNameChange = (name: string) => { set("name", name); set("slug", slugify(name)); };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.success) setImages(prev => [...prev, data.url]);
      else setError(data.error || "Upload thất bại");
    } catch { setError("Không thể upload ảnh"); }
    finally { setUploading(false); e.target.value = ""; }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) { setError("Vui lòng nhập tên sản phẩm"); return; }
    if (!form.price || isNaN(Number(form.price))) { setError("Giá không hợp lệ"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price), original_price: form.original_price ? Number(form.original_price) : null, stock_quantity: Number(form.stock_quantity), images }),
      });
      const data = await res.json();
      if (data.success) router.push("/admin/san-pham");
      else setError(data.error || "Có lỗi xảy ra");
    } catch { setError("Không thể kết nối"); }
    finally { setLoading(false); }
  };

  const inputStyle = { marginBottom: "0" };
  const labelStyle = { color: "#a3a3a3", fontSize: "0.85rem", marginBottom: "0.4rem", display: "block" };
  const fieldStyle = { display: "flex", flexDirection: "column" as const, gap: "0.4rem" };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
        <button onClick={() => router.back()} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: "1.2rem" }}>←</button>
        <h1 style={{ color: "white", fontSize: "1.5rem", fontWeight: 800 }}>Thêm sản phẩm</h1>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {/* Basic info */}
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1.25rem" }}>Thông tin cơ bản</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div style={{ ...fieldStyle, gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Tên sản phẩm *</label>
                <input className="input-dark" style={inputStyle} value={form.name} onChange={e => handleNameChange(e.target.value)} placeholder="iPhone 15 Pro 256GB" />
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Slug</label>
                <input className="input-dark" style={inputStyle} value={form.slug} onChange={e => set("slug", e.target.value)} placeholder="iphone-15-pro-256gb" />
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Thương hiệu</label>
                <select className="input-dark" style={inputStyle} value={form.brand} onChange={e => set("brand", e.target.value)}>
                  {BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Model</label>
                <input className="input-dark" style={inputStyle} value={form.model} onChange={e => set("model", e.target.value)} placeholder="15 Pro" />
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Dung lượng</label>
                <input className="input-dark" style={inputStyle} value={form.storage} onChange={e => set("storage", e.target.value)} placeholder="256GB" />
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Màu sắc</label>
                <input className="input-dark" style={inputStyle} value={form.color} onChange={e => set("color", e.target.value)} placeholder="Natural Titanium" />
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Tình trạng</label>
                <select className="input-dark" style={inputStyle} value={form.condition} onChange={e => set("condition", e.target.value)}>
                  {CONDITIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Bảo hành</label>
                <input className="input-dark" style={inputStyle} value={form.warranty} onChange={e => set("warranty", e.target.value)} placeholder="12 tháng" />
              </div>
              <div style={{ ...fieldStyle, gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Mô tả</label>
                <textarea className="input-dark" value={form.description} onChange={e => set("description", e.target.value)} rows={4} style={{ resize: "vertical" }} placeholder="Mô tả chi tiết sản phẩm..." />
              </div>
            </div>
          </div>

          {/* Images */}
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Hình ảnh</h3>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {images.map((url, i) => (
                <div key={i} style={{ position: "relative" }}>
                  <img src={url} alt="" style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px", border: "1px solid #2a2a2a" }} />
                  <button type="button" onClick={() => setImages(prev => prev.filter((_, j) => j !== i))} style={{ position: "absolute", top: "-6px", right: "-6px", background: "#ef4444", border: "none", borderRadius: "50%", width: "20px", height: "20px", color: "white", cursor: "pointer", fontSize: "0.7rem", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
                </div>
              ))}
              <label style={{ width: "80px", height: "80px", border: "2px dashed #2a2a2a", borderRadius: "8px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: uploading ? "not-allowed" : "pointer", color: "#666", fontSize: "0.7rem", gap: "0.25rem" }}>
                <span style={{ fontSize: "1.5rem" }}>{uploading ? "⏳" : "+"}</span>
                {uploading ? "Đang tải" : "Thêm ảnh"}
                <input type="file" accept="image/*" onChange={handleUpload} style={{ display: "none" }} disabled={uploading} />
              </label>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Giá & Kho</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={fieldStyle}>
                <label style={labelStyle}>Giá bán *</label>
                <input className="input-dark" type="number" value={form.price} onChange={e => set("price", e.target.value)} placeholder="15000000" />
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Giá gốc</label>
                <input className="input-dark" type="number" value={form.original_price} onChange={e => set("original_price", e.target.value)} placeholder="17000000" />
              </div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Số lượng tồn kho</label>
                <input className="input-dark" type="number" min="0" value={form.stock_quantity} onChange={e => set("stock_quantity", e.target.value)} />
              </div>
            </div>
          </div>

          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Cài đặt</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={fieldStyle}>
                <label style={labelStyle}>Trạng thái</label>
                <select className="input-dark" value={form.status} onChange={e => set("status", e.target.value)}>
                  <option value="active">Đang bán</option>
                  <option value="inactive">Ẩn</option>
                </select>
              </div>
              {[{ key: "is_featured", label: "⭐ Sản phẩm nổi bật" }, { key: "is_hot", label: "🔥 Sản phẩm hot" }].map(({ key, label }) => (
                <label key={key} style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer" }}>
                  <input type="checkbox" checked={form[key as keyof FormData] as boolean} onChange={e => set(key as keyof FormData, e.target.checked)} />
                  <span style={{ color: "#e5e5e5", fontSize: "0.875rem" }}>{label}</span>
                </label>
              ))}
            </div>
          </div>

          {error && <p style={{ color: "#ef4444", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "0.75rem", fontSize: "0.875rem" }}>{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
            {loading ? "Đang lưu..." : "✅ Tạo sản phẩm"}
          </button>
          <button type="button" onClick={() => router.back()} className="btn-ghost" style={{ width: "100%", justifyContent: "center" }}>Huỷ</button>
        </div>
      </form>
    </div>
  );
}
