import type { ReactNode } from "react"

interface EmptyStateProps{
    children: ReactNode
}

export function EmptyState({ children }: EmptyStateProps){
    return (
        <div className="div-empty-state">
            {children}
        </div>
    )
}