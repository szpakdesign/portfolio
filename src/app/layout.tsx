import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marcin Szpak — Product Designer & Digital Artist",
  description: "Portfolio of Marcin Szpak, Product Designer and Digital Artist.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
