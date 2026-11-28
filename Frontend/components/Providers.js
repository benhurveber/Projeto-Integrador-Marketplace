'use client'

import { SessionProvider } from "next-auth/react"

// Disponibiliza a sessão para todos os componentes clientes (useSession)
export default function Providers({ children }) {
    return <SessionProvider>{children}</SessionProvider>
}