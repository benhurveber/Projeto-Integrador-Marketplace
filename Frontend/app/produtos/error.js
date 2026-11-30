"use client";

export default function Erro({ error, reset }) {
    return (
        <div className="bg-red-50 border border-red-00 rounded p-4 space -y-2">
            <h2 className="font-bold text-red-700">Algo deu errado!</h2>
            <p>{error.message}</p>
            <button
                onClick={() => reset()}
                className="bg-red-600 text-white px-3 py-1 rounded"
            >
            Tentar novamente
            </button>
        </div>
    )
}