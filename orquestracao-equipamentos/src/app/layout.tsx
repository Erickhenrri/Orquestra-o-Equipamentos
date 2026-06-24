import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orquestração de Movimentações",
  description: "Plataforma operacional para equipamentos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}