import type { Metadata, Viewport } from "next";

import { Navbar } from "@/components/layout/Navbar";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Ārambha",
  description: "Premium AI platform with Ārambha AI, GrowthOS, and Website Packages.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full overflow-x-hidden bg-[color:var(--bg-0)] text-[color:var(--t1)]">
        <SmoothScrollProvider>
          <Navbar />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
