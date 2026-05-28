"use client";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

const NAV = [
  { href: "/admin", label: "📊 Dashboard", exact: true },
  { href: "/admin/san-pham", label: "📱 Sản phẩm" },
  { href: "/admin/don-hang", label: "📦 Đơn hàng" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") return <>{children}</>;

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0a0a0a" }}>
      <aside style={{ width: "240px", background: "#111", borderRight: "1px solid #1a1a1a", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "1.5rem", borderBottom: "1px solid #1a1a1a" }}>
          <span style={{ fontSize: "1.3rem", fontWeight: 900, color: "white" }}>Phone</span>
          <span style={{ fontSize: "1.3rem", fontWeight: 900, color: "#f5ef42" }}>27</span>
          <p style={{ color: "#666", fontSize: "0.7rem", marginTop: "0.25rem" }}>Admin Dashboard</p>
        </div>
        <nav style={{ flex: 1, padding: "1rem 0.75rem" }}>
          {NAV.map(item => {
            const active = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} style={{
                display: "block", padding: "0.65rem 0.75rem", borderRadius: "8px", textDecoration: "none",
                color: active ? "#0a0a0a" : "#a3a3a3",
                background: active ? "#f5ef42" : "transparent",
                fontWeight: active ? 700 : 500,
                fontSize: "0.875rem",
                marginBottom: "0.25rem",
                transition: "all 0.15s",
              }}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div style={{ padding: "1rem" }}>
          <button onClick={handleLogout} style={{ width: "100%", padding: "0.65rem", background: "transparent", border: "1px solid #2a2a2a", borderRadius: "8px", color: "#666", cursor: "pointer", fontSize: "0.875rem" }}>
            🚪 Đăng xuất
          </button>
        </div>
      </aside>
      <main style={{ flex: 1, overflow: "auto", padding: "2rem" }}>
        {children}
      </main>
    </div>
  );
}
