"use server";

import { API_URL, apiFetch } from "@/lib/api";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function criarProduto(formData) {
    const session = await getServerSession(authOptions);

    if(!session?.accessToken || session.error) {
        redirect('/login')
    }

    const tags = JSON.parse(formData.get("tags") || "[]")

    const dados = {
        nome: formData.get("nome"),
        descricao: formData.get("descricao"),
        preco: Number(formData.get("preco")),
        quantidade_estoque: Number(formData.get("quantidade_estoque")),
        tags_ids: tags.map((t) => t.id),
    }

    const resposta = await fetch(`${API_URL}/produtos/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(dados)
    })

    if (!resposta.ok) {
        console.error(resposta.status, await resposta.text())
        throw new Error("Não foi possível cadastrar o produto.")
    }

    revalidatePath("/produtos")
    redirect("/produtos")
}