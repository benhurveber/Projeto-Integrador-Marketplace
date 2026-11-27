import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Marketplace",
  description: "Projeto integrador com Next.Js e DRF - DS1"
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-slate-100 text-slate-800">
        <header className="bg-slate-900   text-white">
          <nav className="max-w-4xl mx-auto flex gap-6 p-4">
            <Link href="/">Início</Link>
            <Link href="/produtos">Produtos</Link>
            <Link href="/pedidos">Pedidos</Link>
            <Link href="/sobre">Sobre</Link>
          </nav>
        </header>
        <main className="max-w-4xl mx-auto p-6">{children}</main>
      </body>
    </html>
  )
}