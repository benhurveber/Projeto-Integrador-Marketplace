import { apiFetch } from "@/lib/api";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";
export const metadata = {title: "Pedidos"}

function formatarData(dataApi) {
    const dataFormatada = new Date(dataApi).toLocaleDateString('pt-BR')
    return dataFormatada
}

export default async function PedidosPage() {
    // Segunda chamada de proteção de proteção: verifica a sessão também no servidor
    const session = await getServerSession(authOptions)
    if (!session || session.error) redirect('/login?callbackUrl=/pedidos');

    // Envia o acces token para as rotas protegidas do Django
    const [pedidos, itensPedido, subtotais] = await Promise.all([
        apiFetch('/pedidos/', session.accessToken),
        apiFetch('/itens-pedido/', session.accessToken),
        apiFetch('/pedidos/subtotal-pedidos/', session.accessToken)
    ])

    return (
        <section>
            <h1 className="text-2xl font-bold mb-4">Pedidos</h1>
            <ul className="space-y-3">
                {pedidos.map((pedido) => (
                    <li key={pedido.id} className="bg-slate-200 rounded p-4 shadow space-y-3">
                        <div>
                            <Link href={`pedido/${pedido.id}`} className="font-semibold text-blue-700">ID {pedido.id}</Link>
                            <p className={`text-sm font-bold ${pedido.status === "confirmado" ? "text-green-500" : (pedido.status === 'aberto' ? "text-amber-500" : "text-red-600")}`}>
                                {pedido.status.toLocaleUpperCase()}
                            </p>
                            <p className="text-sm">Cliente: {pedido.cliente.user.username}</p>
                            <p className="text-sm">Data: {formatarData(pedido.data_pedido)}</p>
                        </div>
                        <div>
                            <h2 className="font-bold">Itens do pedido</h2>
                            <ul>
                                {itensPedido.filter((item) => item.pedido === pedido.id).map((item) => (
                                    <li key={item.id}>
                                        <p>{item.produto.nome} - R$ {item.produto.preco} - Qtd: {item.quantidade}</p>
                                    </li>
                                ))}
                                <p className="font-semibold">
                                    Subtotal: R$ {subtotais.find((st) => st.pedido_id === pedido.id)?.subtotal || '0.00'}
                                </p>
                            </ul>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}