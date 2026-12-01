import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { STORE_CONFIG } from "@/data/store";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${STORE_CONFIG.brandName} — ${STORE_CONFIG.tagline}`,
  description: STORE_CONFIG.heroSubtitle,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="font-sans bg-canvas text-ink selection:bg-accent-soft selection:text-ink">
        {children}
      </body>
    </html>
  );
}
