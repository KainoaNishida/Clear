import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clear",
  description: "A contextual news-reading prototype."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
