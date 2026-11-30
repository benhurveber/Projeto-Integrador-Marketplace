"use client"

import { useState } from "react"
import Link from "next/link"

export default function FiltroProdutos({ produtos }) {
    const [termo, setTermo] = useState('')
    
    const filtrados = produtos.filter((produto) => 
        produto.nome.toLowerCase().includes(termo.toLowerCase())
    )

    return (
        <div>
            <input
                type="search"
                placeholder="Buscar por nome do produto"
                value={termo}
                onChange={(e) => setTermo(e.target.value)}
                className="w-full border rounded p-2 mb-4 bg-white text-black"
            />
            <ul className="space-y-2">
                {filtrados.map((produto) => (
                    <li key={produto.id} className="bg-slate-200 rounded p-4 shadow">
                        <Link href={`produtos/${produto.id}`} className="font-semibold text-blue-700">{produto.nome}</Link>
                        <p className="text-sm">Preço: {produto.preco}</p>
                    </li>
                ))}
            </ul>
            {filtrados.length === 0 && <p>Nenhum produto encontrado.</p>}
        </div>
    )
}