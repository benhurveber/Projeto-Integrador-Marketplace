import { apiFetch } from "@/lib/api";
import { notFound } from "next/navigation";

export async function generateMetadata({params}) {
    const { id } = await params
    const produto = await apiFetch(`/produtos/${id}/`);
        return { title: produto ? produto.nome : "Produto não encontrado"}
}

export default async function DetalheProdutoPage({ params }) {
    const { id } = await params
    let produto;

    try {
        produto = await apiFetch(`/produtos/${id}/`);
    } catch (erro) {
        if (erro.status === 404) {
            notFound()
        }
        throw erro
    }
    
    const tags = produto.tags

    return (
        <article className="bg-white rounded p-6 shadow space-y-3">
            <div className="space-y-1">
                <h1 className="text-2xl font-bold">{produto.nome}</h1>
                <p>{produto.descricao}</p>
                <p>Preço: R$ {produto.preco}</p>
                <p>Estoque: {produto.quantidade_estoque}</p>
            </div>
            <div>
                <h2 className="font-bold">{tags.length > 1 ? 'Categorias' : 'Categoria'}</h2>
                <ul>
                    {tags.map((tag) => (
                        <li key={tag.id}>- {tag.nome}</li>
                    ))}
                </ul>
            </div>
        </article>
    )
}