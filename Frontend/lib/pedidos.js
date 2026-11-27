const pedidos = [
    {
        "id": 1,
        "data_pedido": "2026-09-23T11:47:28.680850-03:00",
        "status": "confirmado",
        "cliente": {
            "user": {
                "id": 3,
                "username": "fraciscoassis"
            },
            "cpf": "96096291058",
            "data_nascimento": "1990-05-04",
            "telefone": "51998254923"
        }
    },
    {
        "id": 2,
        "data_pedido": "2026-09-23T14:08:42.900154-03:00",
        "status": "confirmado",
        "cliente": {
            "user": {
                "id": 4,
                "username": "walterpiton"
            },
            "cpf": "32354045034",
            "data_nascimento": "1985-11-28",
            "telefone": "51985315602"
        }
    },
    {
        "id": 3,
        "data_pedido": "2026-09-23T14:22:37.203634-03:00",
        "status": "aberto",
        "cliente": {
            "user": {
                "id": 3,
                "username": "fraciscoassis"
            },
            "cpf": "96096291058",
            "data_nascimento": "1990-05-04",
            "telefone": "51998254923"
        }
    },
    {
        "id": 4,
        "data_pedido": "2026-10-02T16:06:45.630928-03:00",
        "status": "confirmado",
        "cliente": {
            "user": {
                "id": 3,
                "username": "fraciscoassis"
            },
            "cpf": "96096291058",
            "data_nascimento": "1990-05-04",
            "telefone": "51998254923"
        }
    }
]

export async function getPedidos() {
    return pedidos
}

export async function getPedido(id) {
    return pedidos.find((pedido) => pedido.id === Number(id)) ?? null
}