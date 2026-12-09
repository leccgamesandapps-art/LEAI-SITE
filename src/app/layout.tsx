import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEAI SITE — Create Own AI | LEXUS AI 1.0",
  description:
    "Create your own AI on LEAI SITE. LEXUS AI 1.0 is your model identity with API keys, playground, and an OpenAI-compatible API.",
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
