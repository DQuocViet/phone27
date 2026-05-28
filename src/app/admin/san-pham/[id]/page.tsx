"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { slugify } from "@/lib/utils";
import type { Product, ProductImage } from "@/types";

const CONDITIONS = [{ value: "new", label: "Mới 100%" }, { value: "like-new", label: "Like New" }, { value: "good", label: "Đẹp 99%" }, { value: "fair", label: "Đẹp 95%" }];
const BRANDS = ["Apple", "Samsung", "Xiaomi", "OPPO", "Vivo", "Realme", "OnePlus", "Nokia", "Khác"];

type FormData = { name: string; slug: string; brand: string; model: string; storage: string; color: string; condition: string; price: string; original_price: string; stock_quantity: string; warranty: string; description: string; status: string; is_featured: boolean; is_hot: boolean; };

export default function EditProductPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<FormData | null>(null);
  const [existingImages, setExistingImages] = useState<ProductImage[]>([]);
  const [newImages, setNewImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/admin/products/${id}`)
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          const p: Product = data.data;
          setForm({ name: p.name, slug: p.slug, brand: p.brand, model: p.model || "", storage: p.storage || "", color: p.color || "", condition: p.condition, price: String(p.price), original_price: p.original_price ? String(p.original_price) : "", stock_quantity: String(p.stock_quantity), warranty: p.warranty || "", description: p.description || "", status: p.status, is_featured: Boolean(p.is_featured), is_hot: Boolean(p.is_hot) });
          setExistingImages(p.images || []);
        }
      })
      .finally(() => setFetching(false));
  }, [id]);

  const set = (key: keyof FormData, value: string | boolean) => setForm(f => f ? { ...f, [key]: value } : f);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.success) setNewImages(prev => [...prev, data.url]);
      else setError(data.error || "Upload thất bại");
    } catch { setError("Không thể upload ảnh"); }
    finally { setUploading(false); e.target.value = ""; }
  };

  const handleDeleteImage = async (imgId: number) => {
    if (!confirm("Xóa ảnh này?")) return;
    try {
      await fetch(`/api/admin/products/${id}/images/${imgId}`, { method: "DELETE" });
      setExistingImages(prev => prev.filter(i => i.id !== imgId));
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setError("");
    if (!form.name.trim()) { setError("Vui lòng nhập tên sản phẩm"); return; }
    if (!form.price || isNaN(Number(form.price))) { setError("Giá không hợp lệ"); return; }
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price), original_price: form.original_price ? Number(form.original_price) : null, stock_quantity: Number(form.stock_quantity), newImages }),
      });
      const data = await res.json();
      if (data.success) router.push("/admin/san-pham");
      else setError(data.error || "Có lỗi xảy ra");
    } catch { setError("Không thể kết nối"); }
    finally { setLoading(false); }
  };

  const labelStyle = { color: "#a3a3a3", fontSize: "0.85rem", marginBottom: "0.4rem", display: "block" };
  const fieldStyle = { display: "flex", flexDirection: "column" as const, gap: "0.4rem" };

  if (fetching) return <div style={{ color: "#666", padding: "3rem", textAlign: "center" }}>Đang tải...</div>;
  if (!form) return <div style={{ color: "#ef4444", padding: "3rem", textAlign: "center" }}>Không tìm thấy sản phẩm</div>;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
        <button onClick={() => router.back()} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: "1.2rem" }}>←</button>
        <h1 style={{ color: "white", fontSize: "1.5rem", fontWeight: 800 }}>Sửa sản phẩm</h1>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "1.5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1.25rem" }}>Thông tin cơ bản</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div style={{ ...fieldStyle, gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Tên sản phẩm *</label>
                <input className="input-dark" value={form.name} onChange={e => { set("name", e.target.value); set("slug", slugify(e.target.value)); }} />
              </div>
              <div style={fieldStyle}><label style={labelStyle}>Slug</label><input className="input-dark" value={form.slug} onChange={e => set("slug", e.target.value)} /></div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Thương hiệu</label>
                <select className="input-dark" value={form.brand} onChange={e => set("brand", e.target.value)}>{BRANDS.map(b => <option key={b} value={b}>{b}</option>)}</select>
              </div>
              <div style={fieldStyle}><label style={labelStyle}>Model</label><input className="input-dark" value={form.model} onChange={e => set("model", e.target.value)} /></div>
              <div style={fieldStyle}><label style={labelStyle}>Dung lượng</label><input className="input-dark" value={form.storage} onChange={e => set("storage", e.target.value)} /></div>
              <div style={fieldStyle}><label style={labelStyle}>Màu sắc</label><input className="input-dark" value={form.color} onChange={e => set("color", e.target.value)} /></div>
              <div style={fieldStyle}>
                <label style={labelStyle}>Tình trạng</label>
                <select className="input-dark" value={form.condition} onChange={e => set("condition", e.target.value)}>{CONDITIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}</select>
              </div>
              <div style={fieldStyle}><label style={labelStyle}>Bảo hành</label><input className="input-dark" value={form.warranty} onChange={e => set("warranty", e.target.value)} /></div>
              <div style={{ ...fieldStyle, gridColumn: "1 / -1" }}>
                <label style={labelStyle}>Mô tả</label>
                <textarea className="input-dark" value={form.description} onChange={e => set("description", e.target.value)} rows={4} style={{ resize: "vertical" }} />
              </div>
            </div>
          </div>

          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Hình ảnh</h3>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {existingImages.map(img => (
                <div key={img.id} style={{ position: "relative" }}>
                  <img src={img.image_url} alt="" style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px", border: "1px solid #2a2a2a" }} />
                  <button type="button" onClick={() => handleDeleteImage(img.id)} style={{ position: "absolute", top: "-6px", right: "-6px", background: "#ef4444", border: "none", borderRadius: "50%", width: "20px", height: "20px", color: "white", cursor: "pointer", fontSize: "0.7rem" }}>×</button>
                </div>
              ))}
              {newImages.map((url, i) => (
                <div key={`new-${i}`} style={{ position: "relative" }}>
                  <img src={url} alt="" style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px", border: "1px solid #f5ef42", opacity: 0.8 }} />
                  <button type="button" onClick={() => setNewImages(prev => prev.filter((_, j) => j !== i))} style={{ position: "absolute", top: "-6px", right: "-6px", background: "#ef4444", border: "none", borderRadius: "50%", width: "20px", height: "20px", color: "white", cursor: "pointer", fontSize: "0.7rem" }}>×</button>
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

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "12px", padding: "1.5rem" }}>
            <h3 style={{ color: "white", fontWeight: 700, marginBottom: "1rem" }}>Giá & Kho</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div style={fieldStyle}><label style={labelStyle}>Giá bán *</label><input className="input-dark" type="number" value={form.price} onChange={e => set("price", e.target.value)} /></div>
              <div style={fieldStyle}><label style={labelStyle}>Giá gốc</label><input className="input-dark" type="number" value={form.original_price} onChange={e => set("original_price", e.target.value)} /></div>
              <div style={fieldStyle}><label style={labelStyle}>Tồn kho</label><input className="input-dark" type="number" min="0" value={form.stock_quantity} onChange={e => set("stock_quantity", e.target.value)} /></div>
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
            {loading ? "Đang lưu..." : "💾 Lưu thay đổi"}
          </button>
          <button type="button" onClick={() => router.back()} className="btn-ghost" style={{ width: "100%", justifyContent: "center" }}>Huỷ</button>
        </div>
      </form>
    </div>
  );
}
