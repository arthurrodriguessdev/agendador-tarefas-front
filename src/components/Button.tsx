import type { ReactNode } from "react"

interface ButtonProps{
    typeButton?: "button" | "submit" | "reset"
    className?: string
    disabled?: boolean
    children: ReactNode
    onClick?: ()=> void
}

export function Button({ 
    typeButton="button", 
    className="btn-default",
    children,
    disabled,
    onClick
}: ButtonProps){

    return (
        <button 
            className={className} 
            type={typeButton} 
            onClick={onClick}
            disabled={disabled}>
                { children }
        </button>
    )
}