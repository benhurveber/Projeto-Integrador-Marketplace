import FiltroProdutos from "@/components/FiltroProdutos";
import { apiFetch } from "@/lib/api";
import Link from "next/link";
export const metada = {title: "Produtos"}

export default async function ProdutosPage() {
    const produtos = await apiFetch('/produtos/');

    return (
        <section>
            <div className="flex-justify-between items-center mb-4">
                <h1 className="text-2xl font-bold mb-4">Produtos</h1>
                <Link href="/produtos/novo" className="bg-blue-700 text-white px-3 py-1 rounded">
                    + Novo produto
                </Link>
            </div>
            <FiltroProdutos produtos={produtos} />
        </section>
    )
}