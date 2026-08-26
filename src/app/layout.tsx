import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sepheid | Generative AI Solutions for Non-Profits",
  description: "Redefining Impact Without the High Costs",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Script
          src="https://scout.torvity.com/widget/scout-widget.js"
          data-key="pk_baa9056aa9184d409fe7d705"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
