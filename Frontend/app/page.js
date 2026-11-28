import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-3">
      <h1 className="text-3xl font-bold">Marketplace Simples</h1>
      <p className="text-slate-600">
        Esta é uma página <strong>pública</strong>: qualquer pessoa pode
        acessá-la, com ou sem login.
      </p>
      <div className="flex gap-3">
        <Link href="/produtos" className="rounded bg-slate-200 px-4 py-2 hover:bg-slate-300">
          Ver produtos disponíveis
        </Link>
        <Link href="/pedidos/" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-500">
          Ir para a área restrita
        </Link>
      </div>
    </section>
  )
}