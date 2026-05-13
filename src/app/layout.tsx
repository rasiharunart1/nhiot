import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "NHIoT Vendor Management",
  description: "Internal IoT vendor project management, timeline, finance, and documentation system.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body className="bg-background font-sans antialiased">{children}</body>
    </html>
  );
}
