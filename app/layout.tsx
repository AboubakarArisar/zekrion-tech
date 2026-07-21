import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import Preloader from "./components/preloader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zekrion Technologies | MVPs in Weeks",
  description:
    "Zekrion builds modern websites, mobile apps, AI agents, and automation. Launch fast with quality.",
  metadataBase: new URL("https://zekrion-technologies.vercel.app"),
  openGraph: {
    title: "Zekrion Technologies",
    description:
      "We transform ideas into impactful digital products. Websites, apps, AI, automation.",
    url: "https://zekrion-technologies.vercel.app",
    siteName: "Zekrion Technologies",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zekrion Technologies",
    description:
      "We transform ideas into impactful digital products. Websites, apps, AI, automation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Preloader />
        <div className='min-h-dvh flex flex-col'>
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
