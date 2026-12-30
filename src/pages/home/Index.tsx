import { format } from "date-fns"
import { useTasksData } from "../../services/taskService"
import type { Task } from "../../types/Task.ts"
import { TaskStatus } from "../../types/enums/tasksEnum.ts"
import { ClipboardList, Clock, Bell, CircleX } from "lucide-react"
import { stringToISOFormat, getTimeUntilTaskEvent } from "../../services/utilities/dateUtilities.ts"
import { Spinner } from "../../components/Spinner.tsx"
import { Button } from "../../components/Button.tsx"
import { useEffect, useState } from "react"
import { type SubmitEvent as ReactSubmitEvent } from "react"
import {  createNewTaskByAI } from "../../services/taskService.ts"
import { getInfoAuthenticatedUser } from "../../services/authService.ts"
import type { AuthenticatedUser } from "../../types/Auth.ts"
import { EmptyState } from "../../components/EmptyState.tsx"


export function Index(){
    const { data, isLoading, isError } = useTasksData()
    const [isGeneratingTask, setIsGeneratingTask] = useState(false)
    const [dataUser, setDataUser] = useState<AuthenticatedUser | null>(null)
    const [currentDateTime, setCurrentDateTime] = useState(Date.now())

    // Call the API that return data of authenticated user for to show on the index page
    useEffect(()=>{
        async function fetchUser(){
            try{
                const user = await getInfoAuthenticatedUser()
                setDataUser(user)
            } catch (error: any){
                console.error(error)
            }
        }

        fetchUser()
    }, [])

    // Call the function that sincronize the time 
    useEffect(()=>{
        const interval = setInterval(()=>{
            setCurrentDateTime(Date.now())
        }, 1000)

        return () => clearInterval(interval);
    }, [])

    type typeMessage = "success" | "error" | null
    const [message, setMessage] = useState({
        "message": "",
        "type": null as typeMessage
    })

    if(isLoading){
        return(<Spinner/>)
    }

    if(isError){
        return( <h1>Erro ao fazer a requisição</h1> )
    }

    const listPendingTask: Task[] = []
    const listNotifiedTask: Task[] = []
    const listCancelledTask: Task[] = []

    // Filter tasks by status and add them to the corresponding lists
    data?.forEach((task: Task) => {
        if(task.status === TaskStatus.PENDENTE){
            listPendingTask.push(task)
        } else if(task.status === TaskStatus.CANCELADO){
            listCancelledTask.push(task)
        } else{
            listNotifiedTask.push(task)
        }
    });

    // Ordering pending tasks by 'dataEvento'
    const listPendingSorted = listPendingTask?.toSorted((nowTask, proxTask) => {
        return Date.parse(stringToISOFormat(nowTask.dataEvento)) -
            Date.parse(stringToISOFormat(proxTask.dataEvento));
    });

    const nextTasksComponentHeader = (
        <div className="next-tasks-header">
            <h2>Próximas Notificações</h2>
            <p>Confira os próximos compromissos agendados.</p>
        </div>
    )

    let taskCont = 0
    const nextTasksComponentBody = listPendingSorted?.map((task: Task)=>{
        if(taskCont < 3){
            const component = (
                <div className="next-tasks-body" key={task.id}>
                    <div className="nome-descricao-task">
                        <p>{task.nomeTarefa.toUpperCase()}</p>
                        <p>{task.descricaoTarefa}</p>
                    </div>

                    <p className="task-event-date">
                        <span>Evento</span>
                        <time>{task.dataEvento}</time>
                    </p>
                    <div className="task-countdown">
                        <span className="task-countdown-icon" aria-hidden="true">
                            <Clock />
                        </span>
                        <div>
                            <span className="task-countdown-label">Notificação em</span>
                            <strong>{getTimeUntilTaskEvent(task.dataEvento, currentDateTime)}</strong>
                        </div>
                    </div>
                </div>
            )
            
            taskCont++
            return component
        }
    })

    // Function that control the creation of task by AI prompt
    async function handleGenerateTask(e: ReactSubmitEvent){
        e.preventDefault()
        
        const data = new FormData(e.currentTarget as HTMLFormElement)
        const prompt = data.get("prompt-generate-task") as string
        if(!prompt?.trim()) return
        
        let messageResponse = {"message": "", "type": null as typeMessage}

        try{
            setIsGeneratingTask(true)
            await createNewTaskByAI(prompt)

            messageResponse = {
                "message": "Sua tarefa foi gerada com sucesso!", 
                "type": "success"
            }
            
        } catch(error: any){
            messageResponse = {
                "message": error.message, 
                "type": "error"
            }

        } finally{
            setMessage(messageResponse)
            setIsGeneratingTask(false)
        }

        // Reload after 2s (in the success case)
        if(messageResponse.type === "success") {
            setTimeout(() => {
                window.location.reload()
            }, 2000)
        }
    }

    // AI generate task component
    const AIGenerateTaskComponent = (
        <div className="ai-div">
            <div>
                <h2>Crie suas tarefas com IA</h2>
                <p>
                    Descreva o que você precisa fazer e deixe a 
                    IA organizar suas tarefas!
                </p>
            </div>

            <div>
                <form onSubmit={handleGenerateTask}>
                    <input 
                        type="text" 
                        name="prompt-generate-task"
                        required
                        placeholder="Ex: Preciso estudar para uma prova de Java amanhã..."
                    />

                    <Button typeButton="submit" disabled={isGeneratingTask}>
                        {isGeneratingTask ? "Gerando Tarefa..." : "Gerar Tarefa"}
                    </Button>
                </form>

                {message.message && (
                    <p className={`message ${message.type}-message`}>{message.message}</p>
                )}

            </div>
        </div>
    )

    const totalTasks = data ? data?.length : 0
    const dateNow = format(Date.now(), "EEEE, MMMM d")

    return(
        <div>
            <div className="sub-header-div">
                <div>
                    <span className="date-span">
                        {dateNow}
                    </span>
                    <h1>Olá, {dataUser?.nome}!</h1>
                </div>
            </div>
            <div className="task-cards">
                <div className="task-card">
                    <span className="task-card-icon total"><ClipboardList /></span>
                    <div>
                        <p>{totalTasks}</p>
                        <h3>Total de Tarefas</h3>
                    </div>
                </div>

                <div className="task-card">
                    <span className="task-card-icon pending"><Clock /></span>
                    <div>
                        <p>{listPendingTask.length}</p>
                        <h3>Pendentes</h3>
                    </div>
                </div>

                <div className="task-card">
                    <span className="task-card-icon notified"><Bell /></span>
                    <div>
                        <p>{listNotifiedTask.length}</p>
                        <h3>Notificadas</h3>
                    </div>
                </div>

                <div className="task-card">
                    <span className="task-card-icon cancelled"><CircleX /></span>
                    <div>
                        <p>{listCancelledTask.length}</p>
                        <h3>Canceladas</h3>
                    </div>
                </div>
            </div>

            {AIGenerateTaskComponent}

            {/* Section Next Tasks */}
            <div className="next-tasks-div">
                {nextTasksComponentHeader}

                {listPendingSorted.length > 0 ? (nextTasksComponentBody) : (
                    <EmptyState>
                        <p>Nenhuma notificação agendada.</p>
                        <span>Suas próximas tarefas aparecerão aqui quando forem criadas.</span>
                    </EmptyState>
                )}
            </div>
        </div>
    )
}