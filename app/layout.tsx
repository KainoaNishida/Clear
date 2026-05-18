import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Clear",
  title: {
    default: "Clear | User-Testing Prototype",
    template: "%s | Clear"
  },
  description:
    "A user-testing prototype for contextual news reading, civic/legal ingestion, and progressive story comprehension.",
  openGraph: {
    title: "Clear | User-Testing Prototype",
    description:
      "A user-testing prototype for contextual news reading, civic/legal ingestion, and progressive story comprehension.",
    siteName: "Clear",
    type: "website"
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false
    }
  }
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
