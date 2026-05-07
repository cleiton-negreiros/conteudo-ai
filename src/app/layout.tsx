import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Conteúdo.AI - Plataforma de Criação de Conteúdo",
  description: "Crie, refine e publique conteúdo com IA",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  )
}
