import React from "react"
import type { Metadata, Viewport } from "next";
import { Noto_Serif_KR, Noto_Sans_KR } from "next/font/google";

import "./globals.css";

const notoSerifKR = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-serif",
});

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "채채 한의원 | 전통과 현대의 조화",
  description:
    "채채 한의원은 전통 한의학의 지혜와 현대 의학의 과학적 접근을 결합하여 최상의 치료를 제공합니다.",
};

export const viewport: Viewport = {
  themeColor: "#2D2418",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${notoSansKR.variable} ${notoSerifKR.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
