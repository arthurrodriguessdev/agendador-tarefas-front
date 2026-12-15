import { AuthenticationForm } from "../authentication/AuthenticationForm.tsx"
import type { AuthenticationFormProps } from "../authentication/AuthenticationForm.tsx"
import { BellRing, CheckCircle2, ListChecks, ShieldCheck } from "lucide-react"

interface AuthenticationLayoutProps extends AuthenticationFormProps{
    title: string
    description: string
    mode?: "login" | "register"
}

export function AuthenticationLayout({ children, title, description, mode="login" }: AuthenticationLayoutProps){
    return (
        <div className="login-container">

            {/* Left - resume and presentation */}
            <div className="left-side">
                <div className="brand">
                    <span className="brand-mark"><CheckCircle2 /></span> {/** TODO: Update for to use the logo */}
                    <span>TaskMaster</span>
                </div>

                <div className="left-content" aria-label="Resumo do TaskMaster">
                    <span className="left-eyebrow">
                        <ShieldCheck />
                        Organização segura e simples
                    </span>
                    <h2>Transforme planos em tarefas concluídas.</h2>
                    <p>Centralize compromissos, acompanhe prioridades e receba lembretes no momento certo.</p>

                    <div className="feature-list">
                        <div className="feature-item">
                            <span><ListChecks /></span>
                            <div>
                                <strong>Gestão clara</strong>
                                <small>Visualize tudo em um só lugar</small>
                            </div>
                        </div>
                        <div className="feature-item">
                            <span><BellRing /></span>
                            <div>
                                <strong>Alertas pontuais</strong>
                                <small>Nunca deixe uma tarefa escapar</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form register or login */}
            <div className="right-side">
                <div className="right-content">
                    <div className="mobile-brand">
                        <span className="brand-mark"><CheckCircle2 /></span>
                        <span>TaskMaster</span>
                    </div>

                    <div className="form-heading">
                        <span className="form-kicker">{mode === "login" ? "Acesso à conta" : "Criar conta"}</span>
                        <h1>{title}</h1>
                        <p>{description}</p>
                    </div>

                    <AuthenticationForm>
                        {children}
                    </AuthenticationForm>
                </div>
            </div>
        </div>
    )
}