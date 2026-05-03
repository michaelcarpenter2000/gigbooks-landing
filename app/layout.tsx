import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GigBooks by Olive",
  description:
    "GigBooks helps gig workers see what they actually make after expenses, mileage, and taxes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
