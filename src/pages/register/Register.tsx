import '../login/login.css'
import { useState, type SubmitEvent as ReactSubmitEvent } from 'react'
import { AuthenticationLayout } from '../../components/authentication/AuthenticationLayout.tsx'
import { Button } from '../../components/Button.tsx'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { userRegister } from '../../services/authService.ts'
import type { RegisterDTO } from '../../types/Auth.ts'

export function Register(){
    const [errorMessage, setErrorMessage] = useState("")
    const [successMessage, setSuccessMessage]= useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmation, setShowConfirmation] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    async function handleRegister(event: ReactSubmitEvent){
        event.preventDefault()
        setErrorMessage("")
        setSuccessMessage("")

        const data = new FormData(event.currentTarget as HTMLFormElement)
        const password = data.get("password") as string
        const passwordConfirmation = data.get("passwordConfirmation") as string
        const name = data.get("name") as string
        const email = data.get("email") as string
        if(password !== passwordConfirmation){
            setErrorMessage("As senhas informadas não coincidem.")
            return
        }

        try{
            const registerDTO: RegisterDTO = {
                'nome': name,
                'email': email,
                'senha': password
            }

            setIsLoading(true)
            await userRegister(registerDTO)
            setSuccessMessage("Conta criada com sucesso! Você será redirecionado para a tela de login.")
            
            setTimeout(()=>{
                navigate("/auth/login/")
            }, 2000)
            
        } catch(error: any){
            setErrorMessage(error.message)
        } finally{
            setIsLoading(false)
        }   
    }

    return (
        <AuthenticationLayout 
            title="Primeira vez por aqui?" 
            description="Crie sua conta e deixe sua rotina mais organizada."
            mode="register">

            {successMessage && (<p className="message success-message">{successMessage}</p>)}
            <form onSubmit={handleRegister}>
                <div className="fields-container">
                    <div className="label-input-div">
                        <label htmlFor="register-name">Nome:</label>
                        <div className="input-with-icon">
                            <UserRound />
                            <input 
                                id="register-name" 
                                type="text" 
                                name="name" 
                                placeholder="Seu nome" 
                                minLength={3}
                                maxLength={50}
                                disabled={isLoading}
                                required/>
                        </div>
                    </div>

                    <div className="label-input-div">
                        <label htmlFor="register-email">E-mail:</label>
                        <div className="input-with-icon">
                            <Mail />
                            <input 
                                id="register-email" 
                                type="email" 
                                name="email" 
                                placeholder="voce@exemplo.com" 
                                required 
                                disabled={isLoading}
                                maxLength={100}/>
                        </div>
                    </div>

                    <div className="label-input-div">
                        <label htmlFor="register-password">Senha:</label>
                        <div className="input-with-icon">
                            <LockKeyhole />
                            <input 
                                id="register-password" 
                                type={showPassword ? "text" : "password"} 
                                name="password" 
                                placeholder="Mínimo de 8 caracteres" 
                                minLength={8} 
                                disabled={isLoading}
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
                                name="passwordConfirmation" 
                                placeholder="Repita sua senha" 
                                minLength={8} 
                                disabled={isLoading}
                                required/>

                            <button 
                                type="button" 
                                className="password-toggle" 
                                disabled={isLoading}
                                onClick={() => setShowConfirmation(!showConfirmation)} aria-label={showConfirmation ? "Ocultar confirmação" : "Mostrar confirmação"}>
                                {showConfirmation ? <EyeOff /> : <Eye />}
                            </button>
                        </div>
                    </div>

                    {errorMessage && (<p className="message error-message">{errorMessage}</p>)}

                    <Button typeButton="submit" disabled={isLoading}>
                        <span>{isLoading ? "Criando Conta..." : "Criar Conta"}</span>
                        {!isLoading && <ArrowRight />}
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