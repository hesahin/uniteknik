import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Uniteknik - Endüstriyel İklimlendirme Sistemleri",
  description: "Fabrika ve endüstriyel tesislerde iklimlendirme sistemlerinin montajı, bakımı ve onarımı. 15+ yıllık deneyimimizle güvenilir çözümler sunuyoruz.",
  keywords: ["endüstriyel iklimlendirme", "montaj", "bakım", "onarım", "fabrika", "tesis", "iklimlendirme sistemleri"],
  authors: [{ name: "Uniteknik" }],
  creator: "Uniteknik",
  publisher: "Uniteknik",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://www.uniteknik.com',
    title: 'Uniteknik - Endüstriyel İklimlendirme Sistemleri',
    description: 'Fabrika ve endüstriyel tesislerde iklimlendirme sistemlerinin montajı, bakımı ve onarımı.',
    siteName: 'Uniteknik',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uniteknik - Endüstriyel İklimlendirme Sistemleri',
    description: 'Fabrika ve endüstriyel tesislerde iklimlendirme sistemlerinin montajı, bakımı ve onarımı.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      </head>
      <body className={`${inter.variable} font-inter antialiased bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}
