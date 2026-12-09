import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NUSA DHIPA | AI Agriculture & Livestock Technology",
  description:
    "Artificial Intelligence for Agriculture & Livestock Transformation.",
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
