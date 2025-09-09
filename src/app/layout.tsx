import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";

import "./globals.css";

const PoppinsSans = Poppins({
  variable: "--font-poppins-sans",
  weight: ["400", "700", "900"],
  subsets: ["latin"],
});

const InterMono = Inter({
  variable: "--font-inter-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gerador de Imagens com IA",
  description: "Um aplicativo simples para gerar imagens com IA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${PoppinsSans.variable} ${InterMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
