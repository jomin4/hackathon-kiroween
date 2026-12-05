import type { Metadata } from "next";
import { EB_Garamond, IM_Fell_English } from "next/font/google";
import "./globals.css";

const displayFont = IM_Fell_English({
  variable: "--font-manor-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const bodyFont = EB_Garamond({
  variable: "--font-manor-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Candlelight Interview",
  description:
    "Practice English technical interviews out loud. Every answer carries you one step closer to the company you are aiming for.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
