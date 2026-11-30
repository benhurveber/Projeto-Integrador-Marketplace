export const API_URL = process.env.API_URL

export async function apiFetch(caminho, accesToken) {
    const headers = {}
    if (accesToken) {
        headers.Authorization = `Bearer ${accesToken}`
    }

    
    const resposta = await fetch(`${API_URL}${caminho}`, {
        headers,
        cache: "no-store"
    })

    if (!resposta.ok) {
        const erro = new Error(`Erro ${resposta.status} ao acessar ${caminho}`)
        erro.status = resposta.status
        throw erro
    }
    return resposta.json()
}