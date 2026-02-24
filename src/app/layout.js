import { Cormorant_Garamond, Outfit, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const notoSansKR = Noto_Sans_KR({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "The Next Fellowship | Premier Vision for Youth",
  description:
    "홍천 지역 청소년들을 위한 하이엔드 진로탐색 펠로우쉽. 차원이 다른 전문가 인사이트와 컨설팅을 경험하세요.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@iconify-icon/icon@2.3.0/dist/iconify-icon.min.css"
        />
        <script
          src="https://cdn.jsdelivr.net/npm/iconify-icon@2.3.0/dist/iconify-icon.min.js"
          defer
        ></script>
      </head>
      <body className={`${notoSansKR.variable} ${cormorant.variable} ${outfit.variable}`}>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
