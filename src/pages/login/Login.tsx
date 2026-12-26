import './login.css'
import { useState, type SubmitEvent as ReactSubmitEvent } from "react"
import { AuthenticationLayout } from '../../components/authentication/AuthenticationLayout.tsx'
import { Button } from '../../components/Button.tsx'
import { Link, useNavigate } from 'react-router-dom'
import { getAccessToken } from '../../services/authService.ts'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'

export function Login(){
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    async function handlerLogin(e: ReactSubmitEvent){
        e.preventDefault()
        setErrorMessage("")

        try{
            const data = new FormData(e.currentTarget as HTMLFormElement)
            const email = data.get('email') as string
            const senha = data.get('senha') as string
            if(!email || !senha) throw Error('Informe seu e-mail e sua senha.')

            setIsLoading(true)
            await getAccessToken({email, senha})
            navigate("/tasks/")

        } catch(error: any){
            setErrorMessage(error.message)
        } finally{
            setIsLoading(false)
        }
    }

    return (
        <AuthenticationLayout 
            title="Seja bem-vindo!" 
            description="Acesse sua conta para continuar organizando suas atividades."
            mode="login">

            <form onSubmit={handlerLogin}>
                <div className="fields-container">
                    <div className="label-input-div">
                        <label htmlFor="login-email">E-mail:</label>
                        <div className="input-with-icon">
                            <Mail />
                            <input 
                                id="login-email" 
                                type="email" 
                                name="email" 
                                placeholder="seuemail@exemplo.com" 
                                disabled={isLoading}
                                required/>
                        </div>
                    </div>

                    <div className="label-input-div">
                        <label htmlFor="login-password">Senha:</label>
                        <div className="input-with-icon">
                            <LockKeyhole />
                            <input 
                                id="login-password" 
                                type={showPassword ? "text" : "password"} 
                                name="senha" 
                                placeholder="Digite sua senha"
                                disabled={isLoading} 
                                required/>
                            <button 
                                type="button" 
                                className="password-toggle" 
                                disabled={isLoading}
                                onClick={() => setShowPassword(!showPassword)} 
                                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}>
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>
                        </div>
                    </div>

                    {errorMessage && (<p className="message error-message">{errorMessage}</p>)}

                    <Button typeButton="submit" disabled={isLoading}>
                        <span>{isLoading ? "Entrando..." : "Entrar"}</span>
                        {!isLoading && <ArrowRight />}
                    </Button>
                </div>
                <p className="auth-switch">
                    Ainda não tem uma conta?
                    <Link to="/auth/register/">Criar conta</Link>
                </p>
            </form>   
        </AuthenticationLayout>
    )
}