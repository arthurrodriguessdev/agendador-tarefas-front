import './login.css'
import { type SubmitEvent as ReactSubmitEvent } from "react"
import { AuthenticationLayout } from '../../components/authentication/AuthenticationLayout.tsx'
import { Button } from '../../components/Button.tsx'
import { Link, useNavigate } from 'react-router-dom'
import { getAccessToken } from '../../services/authService.ts'


export function Login(){
    async function handlerLogin(e: ReactSubmitEvent){
        e.preventDefault()
        const navigate = useNavigate()

        try{
            const data = new FormData(e.currentTarget as HTMLFormElement)
            const email = data.get('email') as string
            const password = data.get('password') as string
            if(!email || !password) throw Error('Erro no login!') // tratar exibindo msg de erro dps

            await getAccessToken({email, password})
            navigate("/tasks/")

        } catch(error: any){
            console.log(error.message)
        }
    }

    return (
        <AuthenticationLayout 
            title="Seja bem-vindo!" 
            description="Realize seu login e comece a projetar sua próxima atividade!">

            <form onSubmit={handlerLogin}>
                <div className="fields-container">
                    <div className="label-input-div">
                        <label>E-mail:</label>
                        <input type="email" name="email"/>
                    </div>

                    <div className="label-input-div">
                        <label>Senha:</label>
                        <input type="password" name="password"/>
                    </div>
                    <Button typeButton="submit">Entrar</Button>
                </div>
                <span>
                    <Link to="/auth/register/">Não tem conta? Clique aqui</Link>
                </span>
            </form>   
        </AuthenticationLayout>
    )
}