import '../login/login.css'
import { useState, type SubmitEvent as ReactSubmitEvent } from 'react'
import { AuthenticationLayout } from '../../components/authentication/AuthenticationLayout.tsx'
import { Button } from '../../components/Button.tsx'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Register(){
    const [errorMessage, setErrorMessage] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmation, setShowConfirmation] = useState(false)

    // TODO: conceting this handler with backend api
    function handleRegister(event: ReactSubmitEvent){
        event.preventDefault()
        setErrorMessage("")

        const data = new FormData(event.currentTarget as HTMLFormElement)
        const password = data.get("senha") as string
        const confirmation = data.get("confirmacao") as string

        if(password !== confirmation){
            setErrorMessage("As senhas informadas não coincidem.")
        }
    }

    return (
        <AuthenticationLayout 
            title="Primeira vez por aqui?" 
            description="Crie sua conta e deixe sua rotina mais organizada."
            mode="register">

            <form onSubmit={handleRegister}>
                <div className="fields-container">
                    <div className="label-input-div">
                        <label htmlFor="register-name">Nome:</label>
                        <div className="input-with-icon">
                            <UserRound />
                            <input id="register-name" type="text" name="nome" placeholder="Seu nome" required/>
                        </div>
                    </div>

                    <div className="label-input-div">
                        <label htmlFor="register-email">E-mail:</label>
                        <div className="input-with-icon">
                            <Mail />
                            <input id="register-email" type="email" name="email" placeholder="voce@exemplo.com" required/>
                        </div>
                    </div>

                    <div className="label-input-div">
                        <label htmlFor="register-password">Senha:</label>
                        <div className="input-with-icon">
                            <LockKeyhole />
                            <input 
                                id="register-password" 
                                type={showPassword ? "text" : "password"} 
                                name="senha" 
                                placeholder="Mínimo de 8 caracteres" 
                                minLength={8} 
                                required/>
                                
                            <button 
                                type="button" 
                                className="password-toggle" 
                                onClick={() => setShowPassword(!showPassword)} 
                                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}>
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>
                        </div>
                    </div>

                    <div className="label-input-div">
                        <label htmlFor="register-confirmation">Confirmação de senha:</label>
                        <div className="input-with-icon">
                            <LockKeyhole />
                            <input 
                                id="register-confirmation" 
                                type={showConfirmation ? "text" : "password"} 
                                name="confirmacao" 
                                placeholder="Repita sua senha" 
                                minLength={8} 
                                required/>

                            <button 
                                type="button" 
                                className="password-toggle" 
                                onClick={() => setShowConfirmation(!showConfirmation)} aria-label={showConfirmation ? "Ocultar confirmação" : "Mostrar confirmação"}>
                                {showConfirmation ? <EyeOff /> : <Eye />}
                            </button>
                        </div>
                    </div>

                    {errorMessage && (<p className="message error-message">{errorMessage}</p>)}

                    <Button typeButton="submit">
                        <span>Criar conta</span>
                        <ArrowRight />
                    </Button>
                </div>
                <p className="auth-switch">
                    Já possui uma conta?
                    <Link to="/auth/login/">Entrar</Link>
                </p>
            </form>
        </AuthenticationLayout>
    )
}