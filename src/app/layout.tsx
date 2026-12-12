import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qurtuba Institute",
  description: "Islamic knowledge, education, and community development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
