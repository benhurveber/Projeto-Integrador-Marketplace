import Link from "next/link";

export default function NotFound() {
    return (
        <section className="text-center space-y-3">
            <h1 className="text-2xl font-bold">Página não encontrada</h1>
            <p>O conteúdo que você procura não existe ou foi removido.</p>
            <Link href={"/livros"} className="text-blue-700 underline">
                Voltar para a lista
            </Link>
        </section>
    )
}