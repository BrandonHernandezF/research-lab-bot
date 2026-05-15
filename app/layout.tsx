import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Research Lab — Asistente de Investigación | Tec de Monterrey",
  description:
    "Asistente virtual para investigadores del Tecnológico de Monterrey sobre investigación clínica y pre-clínica.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className={`${inter.className} h-full`}>{children}</body>
    </html>
  );
}
