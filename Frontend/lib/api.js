const API_URL = process.env.API_URL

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
        throw new Error(`Erro ${resposta.status} ao acessar ${caminho}`)
    }
    return resposta.json()
}