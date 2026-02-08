import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#ff4081',
};

export const metadata: Metadata = {
  title: "🚩 Know Your Red Flags",
  description: "Discover your dev red flags with a fun, self-reflective quiz! We all have them... let's find yours 😌",
  keywords: ["developer", "red flags", "coding", "tech", "self-awareness", "dev life", "programming"],
  authors: [{ name: "Red Flag Developer" }],
  openGraph: {
    title: "🚩 Know Your Red Flags",
    description: "We all have them... let's find yours 😌 Discover your dev red flags!",
    type: "website",
    siteName: "Know Your Red Flags",
  },
  twitter: {
    card: "summary_large_image",
    title: "🚩 Know Your Red Flags",
    description: "Discover your dev red flags! We all have them... 😌",
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🚩</text></svg>" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Red Flags" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className={poppins.className}>
        {children}
      </body>
    </html>
  );
}
