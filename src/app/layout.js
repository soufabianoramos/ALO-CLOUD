import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Portal do Técnico | Consulta de Compatibilidade de Películas 3D e Celulares",
  description: "Melhor portal para consulta de compatibilidade de películas 3D, downloads de utilitários e compartilhamento de conhecimento entre lojas de celulares, informática e eletrônica do Brasil.",
  keywords: "película 3d, tabela de películas compatíveis, película de vidro, película de cerâmica, hydrogel, compatibilidade de películas de celular, atacado de películas para celular, distribuidor de acessórios, portal do técnico, conserto de celular, ferramentas para técnicos, lojista de celular, eletrônica, informática",
  openGraph: {
    title: "Portal do Técnico | Rede de Lojistas de Celular",
    description: "Consulte rapidamente qual película serve em qual aparelho. O maior guia de compatibilidade do Brasil para lojistas de celular e informática.",
    type: "website",
    locale: "pt_BR",
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
