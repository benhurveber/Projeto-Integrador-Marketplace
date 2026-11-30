'use client'

import { criarProduto } from "@/app/produtos/actions"
import { useState } from "react"

export default function FormNovoProduto({ tags }) {
    const [tagsSelecionadas, setTagsSelecionadas] = useState([])

    return (
        <form action={criarProduto} className="space-y-3">
            <input name="nome" placeholder="Nome do produto" required
                className="text-black w-full border rounded p-2 bg-white" />
            <input name="descricao" type="textarea" placeholder="Descrição" required
                className="text-black w-full border rounded p-2 bg-white" />
            <input name="preco" type="number" step="0.01" min="0" placeholder="Preço" required
                className="text-black w-full border rounded p-2 bg-white" />
            <input name="quantidade_estoque" type="number" placeholder="Quantidade em estoque" required
                className="text-black w-full border rounded p-2 bg-white" />

            <div className="space-y-2">
                <input type="hidden" name="tags" value={JSON.stringify(tagsSelecionadas)} />
                <label htmlFor="tags" className="block text-sm font-bold">Tags</label>
                <select
                    id="tags"
                    value=''
                    onChange={(e) => {
                        const tag = tags.find((t) => t.nome === e.target.value)
                        if (!tag) return
                        setTagsSelecionadas((prev) => 
                            prev.some((t) => t.id === tag.id) ? prev : [...prev, {id: tag.id, nome: tag.nome}]
                        )
                    }}
                    className="w-full rounded border bg-white p-2 text-black"
                >
                        <option value='' disabled hidden>Selecione...</option>
                        {tags.map((tag) => (
                            <option key={tag.id} value={tag.nome}>{tag.nome}</option>
                        ))}
                </select>
                
                {tagsSelecionadas.length === 0 ? (
                    <p className="text-sm text-gray-400">Nenhuma tag selecionada</p>
                ) : (
                    <ul className="flex flex-wrap gap-2">
                        {tagsSelecionadas.map((ts) => (
                            <li key={ts.nome} className="flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                                {ts.nome}
                                <button type="button" aria-label={`Remover ${ts.nome}`} 
                                    onClick={() =>
                                        setTagsSelecionadas((prev) => prev.filter((tag) => tag.nome !== ts.nome))
                                    }
                                className="text-blue-600 transition hover:text-red-600"
                                >
                                    X
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        
            <button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded">
                Salvar
            </button>
        </form>
    )
}