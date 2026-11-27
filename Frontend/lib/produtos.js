const produtos = [
    {
        "id": 1,
        "nome": "Monitor Gamer 24/ Full HD",
        "descricao": "Monitor LED Full HD com taxa de atualização de 165Hz.",
        "preco": "899.90",
        "quantidade_estoque": 15,
        "tags": [
            {
                "id": 1,
                "nome": "Eletrônicos"
            },
            {
                "id": 2,
                "nome": "Informática"
            }
        ]
    },
    {
        "id": 2,
        "nome": "Mouse Sem Fio Ergonomia",
        "descricao": "Mouse sem fio com conexão USB e bateria recarregável.",
        "preco": "79.90",
        "quantidade_estoque": 50,
        "tags": [
            {
                "id": 2,
                "nome": "Informática"
            },
            {
                "id": 3,
                "nome": "Acessórios"
            }
        ]
    },
    {
        "id": 3,
        "nome": "Controle Bluetooth",
        "descricao": "Controle compatível com PC, Android e Smart TV.",
        "preco": "159.90",
        "quantidade_estoque": 27,
        "tags": [
            {
                "id": 2,
                "nome": "Informática"
            }
        ]
    },
    {
        "id": 4,
        "nome": "Introdução ao Django",
        "descricao": "Livro para iniciantes aprenderem desenvolvimento web com Django.",
        "preco": "69.90",
        "quantidade_estoque": 40,
        "tags": [
            {
                "id": 4,
                "nome": "Livros"
            }
        ]
    },
    {
        "id": 5,
        "nome": "Luminária de mesa LED",
        "descricao": "Luminária de mesa com ajuste de intensidade de luz.",
        "preco": "119.90",
        "quantidade_estoque": 17,
        "tags": [
            {
                "id": 5,
                "nome": "Casa e Decoração"
            }
        ]
    },
    {
        "id": 6,
        "nome": "Garrafa térmica 750ml",
        "descricao": "Garrafa de aço inox com conservação térmica por até 12 horas.",
        "preco": "49.90",
        "quantidade_estoque": 74,
        "tags": [
            {
                "id": 6,
                "nome": "Esportes"
            }
        ]
    },
    {
        "id": 7,
        "nome": "Caderno Universitário",
        "descricao": "Caderno espiral capa dura com 10 matérias.",
        "preco": "24.90",
        "quantidade_estoque": 100,
        "tags": [
            {
                "id": 8,
                "nome": "Papelaria"
            }
        ]
    },
    {
        "id": 8,
        "nome": "Fone de Ouvido Bluetooth",
        "descricao": "Fone sem fio com cancelamento de ruído",
        "preco": "299.90",
        "quantidade_estoque": 25,
        "tags": [
            {
                "id": 1,
                "nome": "Eletrônicos"
            }
        ]
    },
    {
        "id": 9,
        "nome": "Headset Gamer",
        "descricao": "Headset com microfone e áudio surround.",
        "preco": "189.90",
        "quantidade_estoque": 11,
        "tags": [
            {
                "id": 7,
                "nome": "Games"
            }
        ]
    }
]

export async function getProdutos() {
    return produtos
}

export async function getProduto(id) {
    return produtos.find((produto) => produto.id === Number(id)) ?? null
}