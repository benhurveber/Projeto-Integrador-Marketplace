import { apiFetch } from "@/lib/api";
import { criarProduto } from "../actions";
import FormNovoProduto from "@/components/FormNovoProduto";

export const metadata = { title: "Novo produto" };

export default async function NovoProdutoPage() {
    const tags = await apiFetch('/tags/')

    return (
        <section className="max-w-md">
            <h1 className="text-2xl font-bold mb-4">Novo produto</h1>
            <FormNovoProduto tags={tags}/>
        </section>
    )
}