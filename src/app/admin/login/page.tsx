"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.email.trim() || !form.password.trim()) { setError("Vui lòng nhập đầy đủ thông tin"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) router.push("/admin");
      else setError(data.error || "Đăng nhập thất bại");
    } catch { setError("Không thể kết nối. Vui lòng thử lại."); }
    finally { setLoading(false); }
  };

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div style={{ width: "100%", maxWidth: "380px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "2rem", fontWeight: 900 }}>
            <span style={{ color: "white" }}>Phone</span>
            <span style={{ color: "#f5ef42" }}>27</span>
          </div>
          <p style={{ color: "#666", fontSize: "0.85rem", marginTop: "0.25rem" }}>Admin Dashboard</p>
        </div>

        <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: "16px", padding: "2rem" }}>
          <h1 style={{ color: "white", fontSize: "1.25rem", fontWeight: 700, marginBottom: "1.5rem", textAlign: "center" }}>Đăng nhập</h1>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label style={{ color: "#a3a3a3", fontSize: "0.85rem", marginBottom: "0.4rem", display: "block" }}>Email</label>
              <input
                className="input-dark"
                type="email"
                placeholder="admin@phone27.vn"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                autoComplete="email"
              />
            </div>
            <div>
              <label style={{ color: "#a3a3a3", fontSize: "0.85rem", marginBottom: "0.4rem", display: "block" }}>Mật khẩu</label>
              <input
                className="input-dark"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                autoComplete="current-password"
              />
            </div>

            {error && (
              <p style={{ color: "#ef4444", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: "8px", padding: "0.75rem", fontSize: "0.875rem", textAlign: "center" }}>
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}>
              {loading ? "Đang đăng nhập..." : "Đăng nhập →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
