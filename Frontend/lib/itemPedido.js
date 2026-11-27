const itensPedido = [
    {
        "id": 1,
        "quantidade": 2,
        "preco_venda": "899.90",
        "pedido": 1,
        "produto": {
            "id": 1,
            "nome": "Monitor Gamer 24/ Full HD",
            "descricao": "Monitor LED Full HD com taxa de atualização de 165Hz.",
            "preco": "899.90",
            "quantidade_estoque": 15,
            "tags": [
                1,
                2
            ]
        }
    },
    {
        "id": 2,
        "quantidade": 1,
        "preco_venda": "49.90",
        "pedido": 2,
        "produto": {
            "id": 6,
            "nome": "Garrafa térmica 750ml",
            "descricao": "Garrafa de aço inox com conservação térmica por até 12 horas.",
            "preco": "49.90",
            "quantidade_estoque": 74,
            "tags": [
                6
            ]
        }
    },
    {
        "id": 3,
        "quantidade": 3,
        "preco_venda": "159.90",
        "pedido": 2,
        "produto": {
            "id": 3,
            "nome": "Controle Bluetooth",
            "descricao": "Controle compatível com PC, Android e Smart TV.",
            "preco": "159.90",
            "quantidade_estoque": 27,
            "tags": [
                2
            ]
        }
    },
    {
        "id": 4,
        "quantidade": 1,
        "preco_venda": "189.90",
        "pedido": 2,
        "produto": {
            "id": 9,
            "nome": "Headset Gamer",
            "descricao": "Headset com microfone e áudio surround.",
            "preco": "189.90",
            "quantidade_estoque": 11,
            "tags": [
                7
            ]
        }
    },
    {
        "id": 5,
        "quantidade": 5,
        "preco_venda": "24.90",
        "pedido": 3,
        "produto": {
            "id": 7,
            "nome": "Caderno Universitário",
            "descricao": "Caderno espiral capa dura com 10 matérias.",
            "preco": "24.90",
            "quantidade_estoque": 100,
            "tags": [
                8
            ]
        }
    },
    {
        "id": 6,
        "quantidade": 1,
        "preco_venda": "119.90",
        "pedido": 3,
        "produto": {
            "id": 5,
            "nome": "Luminária de mesa LED",
            "descricao": "Luminária de mesa com ajuste de intensidade de luz.",
            "preco": "119.90",
            "quantidade_estoque": 17,
            "tags": [
                5
            ]
        }
    },
    {
        "id": 7,
        "quantidade": 2,
        "preco_venda": "299.90",
        "pedido": 3,
        "produto": {
            "id": 8,
            "nome": "Fone de Ouvido Bluetooth",
            "descricao": "Fone sem fio com cancelamento de ruído",
            "preco": "299.90",
            "quantidade_estoque": 25,
            "tags": [
                1
            ]
        }
    },
    {
        "id": 8,
        "quantidade": 1,
        "preco_venda": "119.90",
        "pedido": 4,
        "produto": {
            "id": 5,
            "nome": "Luminária de mesa LED",
            "descricao": "Luminária de mesa com ajuste de intensidade de luz.",
            "preco": "119.90",
            "quantidade_estoque": 17,
            "tags": [
                5
            ]
        }
    }
]


export async function getItensPedido() {
    return itensPedido
}

export async function geItemPedido(id) {
    return itensPedido.find((pedido) => pedido.id === Number(id)) ?? null
}