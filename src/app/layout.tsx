import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import MobileBottomBar from "@/components/layout/mobile-bottom-bar";
import CartProvider from "@/components/cart/cart-provider";

const inter = Inter({ subsets: ["latin", "vietnamese"] });

export const metadata: Metadata = {
  title: "Phone27 - Mua Bán Điện Thoại Uy Tín",
  description:
    "Chuyên mua bán, sửa chữa, trao đổi điện thoại. Thu cũ đổi mới trợ giá cao. Địa chỉ: 436A đường 3/2 HCM. LH: 034.222.0901",
  keywords:
    "mua bán điện thoại, iPhone cũ, sửa chữa điện thoại, thu cũ đổi mới, Phone27",
  openGraph: {
    title: "Phone27 - Uy Tín Tạo Nên Thương Hiệu",
    description: "Chuyên mua bán, sửa chữa, trao đổi điện thoại tại HCM",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={inter.className} style={{ background: "#0a0a0a" }}>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileBottomBar />
        </CartProvider>
      </body>
    </html>
  );
}
