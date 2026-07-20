import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Out Finance Assessoria | BPO Financeiro e Gestão Estratégica",
  description: "Especialistas em BPO Financeiro e Gestão Financeira para pequenas e médias empresas. Transformamos sua gestão em base para decisões seguras.",
  keywords: "BPO Financeiro, Gestão Financeira, Out Finance Assessoria, Consultoria Financeira, Planejamento Financeiro, Fluxo de Caixa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
