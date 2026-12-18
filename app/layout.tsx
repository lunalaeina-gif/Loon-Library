import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Loon Library",
  description:
    "A little space for big ideas. Discover stories and enjoy your reading journey at Loon Library.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}