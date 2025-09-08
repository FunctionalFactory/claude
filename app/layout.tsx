import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: "Korea Nomad | 한국 노마드 가이드 - 당신에게 완벽한 도시를 찾아보세요",
    template: "%s | Korea Nomad"
  },
  description: "대한민국 어디에서든 노마드 라이프를 시작하세요. 2,847명의 노마드가 평가한 실시간 데이터로 당신에게 완벽한 도시를 찾아보세요. 부산, 제주, 강릉 등 52개 도시 정보를 확인하세요.",
  keywords: [
    "한국 노마드",
    "디지털 노마드",
    "워케이션",
    "한달살기", 
    "부산 노마드",
    "제주 노마드",
    "강릉 워케이션",
    "코워킹 스페이스",
    "원격근무",
    "한국 여행",
    "도시 생활",
    "노마드 추천"
  ],
  authors: [{ name: "Korea Nomad Team" }],
  creator: "Korea Nomad",
  publisher: "Korea Nomad",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://koreanomad.com",
    siteName: "Korea Nomad",
    title: "Korea Nomad | 한국 노마드 가이드",
    description: "대한민국 어디에서든 노마드 라이프를 시작하세요. 2,847명의 노마드가 평가한 실시간 데이터로 당신에게 완벽한 도시를 찾아보세요.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Korea Nomad - 한국 노마드 가이드",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Korea Nomad | 한국 노마드 가이드",
    description: "대한민국 어디에서든 노마드 라이프를 시작하세요. 2,847명의 노마드가 평가한 실시간 데이터로 당신에게 완벽한 도시를 찾아보세요.",
    images: ["/og-image.jpg"],
    creator: "@koreanomad",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    other: {
      "naver-site-verification": "your-naver-verification-code",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
