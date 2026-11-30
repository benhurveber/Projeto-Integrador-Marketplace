'use client'

import { criarProduto } from "@/app/produtos/actions"
import { useState } from "react"

export default function FormNovoProduto({ tags }) {
    const [tagsSelecionadas, setTagsSelecionadas] = useState([])

    return (
        <form action={criarProduto} className="space-y-3">
            <input name="nome" placeholder="Nome do produto" required
                className="text-black w-full border rounded p-2 bg-white" />
            <input name="descricao" placeholder="Descrição" required
                className="text-black w-full border rounded p-2 bg-white" />
            <input name="preco" type="number" placeholder="Preço" required
                className="text-black w-full border rounded p-2 bg-white" />
            <input name="quantidade_estoque" type="number" placeholder="Quantidade em estoque" required
                className="text-black w-full border rounded p-2 bg-white" />

            <label htmlFor="tags">Tags</label><br></br>
            <select>
                {tags.map((tag) => (
                    <option key={tag.id} value={tag.nome}>{tag.nome}</option>
                ))}
            </select>
        
            <button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded">
                Salvar
            </button>
        </form>
    )
}