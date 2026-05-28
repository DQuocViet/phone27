"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(10,10,10,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #1a1a1a",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
          }}
        >
          <span
            style={{
              fontSize: "1.5rem",
              fontWeight: 900,
              color: "white",
              letterSpacing: "-0.02em",
            }}
          >
            Phone
          </span>
          <span
            style={{
              fontSize: "1.5rem",
              fontWeight: 900,
              color: "#f5ef42",
              letterSpacing: "-0.02em",
            }}
          >
            27
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex" style={{ display: "flex", gap: "2rem" }}>
          <Link
            href="/"
            style={{
              color: "#e5e5e5",
              textDecoration: "none",
              fontSize: "0.95rem",
              fontWeight: 500,
            }}
          >
            Trang chủ
          </Link>
          <Link
            href="/san-pham"
            style={{
              color: "#e5e5e5",
              textDecoration: "none",
              fontSize: "0.95rem",
              fontWeight: 500,
            }}
          >
            Sản phẩm
          </Link>
          <a
            href="#dich-vu"
            style={{
              color: "#e5e5e5",
              textDecoration: "none",
              fontSize: "0.95rem",
              fontWeight: 500,
            }}
          >
            Dịch vụ
          </a>
          <a
            href="#lien-he"
            style={{
              color: "#e5e5e5",
              textDecoration: "none",
              fontSize: "0.95rem",
              fontWeight: 500,
            }}
          >
            Liên hệ
          </a>
        </nav>

        {/* Right: phone + cart */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <a
            href="tel:0342220901"
            className="hidden md:flex"
            style={{
              color: "#f5ef42",
              fontWeight: 700,
              fontSize: "0.95rem",
              textDecoration: "none",
            }}
          >
            📞 034.222.0901
          </a>

          {/* Cart */}
          <Link
            href="/gio-hang"
            style={{
              position: "relative",
              color: "#e5e5e5",
              textDecoration: "none",
            }}
          >
            <span style={{ fontSize: "1.4rem" }}>🛒</span>
            {itemCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-8px",
                  background: "#f5ef42",
                  color: "#0a0a0a",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden"
            style={{
              background: "none",
              border: "none",
              color: "#e5e5e5",
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            background: "#111",
            borderTop: "1px solid #1a1a1a",
            padding: "1rem",
          }}
        >
          <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              style={{
                color: "#e5e5e5",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: 500,
              }}
            >
              Trang chủ
            </Link>
            <Link
              href="/san-pham"
              onClick={() => setMobileOpen(false)}
              style={{
                color: "#e5e5e5",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: 500,
              }}
            >
              Sản phẩm
            </Link>
            <a
              href="#dich-vu"
              onClick={() => setMobileOpen(false)}
              style={{
                color: "#e5e5e5",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: 500,
              }}
            >
              Dịch vụ
            </a>
            <a
              href="tel:0342220901"
              style={{
                color: "#f5ef42",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "1rem",
              }}
            >
              📞 034.222.0901
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
