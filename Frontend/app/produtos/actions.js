"use server";

import { apiFetch } from "@/lib/api";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function criarProduto(formData) {
    const dados = {
        nome: formData.get("nome"),
        descricao: formData.get("descricao"),
        preco: Number(formData.get("preco")),
        quantidade_estoque: formData.get("quantidade_estoque")
    }

    const resposta = await fetch(`${apiFetch}/produtos/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    })

    if (!resposta.ok) {
        throw new Error("Não foi possível cadastrar o produto.")
    }

    revalidatePath("/produtos")
    redirect("/produtos")
}