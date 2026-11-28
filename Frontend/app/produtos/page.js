import { apiFetch } from "@/lib/api";
import Link from "next/link";
export const metada = {title: "Produtos"}

export default async function ProdutosPage() {
    const produtos = await apiFetch('/produtos/');

    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">Produtos</h1>
            <ul className="space-y-2">
                {produtos.map((produto) => (
                    <li key={produto.id} className="bg-slate-200 rounded p-4 shadow">
                        <Link href={`produtos/${produto.id}`} className="font-semibold text-blue-700">{produto.nome}</Link>
                        <p className="text-sm">{produto.descricao}</p>
                        <p className="text-sm">Preço: {produto.preco}</p>
                        <p className="text-sm">Estoque: {produto.quantidade_estoque}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}