import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEAI SITE — LEXUS AI 1.0",
  description: "LEAI SITE is an AI platform powered by LEXUS AI 1.0. Access the model through a simple OpenAI-compatible API.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0a0a0f] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
