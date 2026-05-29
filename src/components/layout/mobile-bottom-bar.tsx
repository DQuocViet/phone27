"use client";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";

export default function MobileBottomBar() {
  const { itemCount } = useCart();

  return (
    <div
      className="md:hidden"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "rgba(17,17,17,0.97)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid #2a2a2a",
        height: "60px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <a
        href="tel:0342220901"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textDecoration: "none",
          color: "#f5ef42",
          fontSize: "0.7rem",
          fontWeight: 700,
          gap: "2px",
        }}
      >
        <span style={{ fontSize: "1.2rem" }}>📞</span>
        <span>Gọi ngay</span>
      </a>

      <a
        href="https://zalo.me/0342220901"
        target="_blank"
        rel="noopener noreferrer"
        style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textDecoration: "none", color: "#0068ff", fontSize: "0.65rem", fontWeight: 700, gap: "2px", borderLeft: "1px solid #2a2a2a" }}
      >
        <span style={{ fontSize: "1.1rem" }}>💬</span>
        <span>Zalo</span>
      </a>

      <a
        href="https://www.facebook.com/quy.trong.0803"
        target="_blank"
        rel="noopener noreferrer"
        style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textDecoration: "none", color: "#1877f2", fontSize: "0.65rem", fontWeight: 700, gap: "2px", borderLeft: "1px solid #2a2a2a", borderRight: "1px solid #2a2a2a" }}
      >
        <span style={{ fontSize: "1.1rem" }}>📘</span>
        <span>Facebook</span>
      </a>

      <Link
        href="/gio-hang"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textDecoration: "none",
          color: "#e5e5e5",
          fontSize: "0.7rem",
          fontWeight: 700,
          gap: "2px",
          position: "relative",
        }}
      >
        <span style={{ fontSize: "1.2rem" }}>🛒</span>
        <span>Giỏ hàng</span>
        {itemCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: "4px",
              right: "20%",
              background: "#f5ef42",
              color: "#0a0a0a",
              borderRadius: "50%",
              width: "16px",
              height: "16px",
              fontSize: "0.6rem",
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
    </div>
  );
}
