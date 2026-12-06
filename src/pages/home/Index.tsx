import { format } from "date-fns"
import { useTasksData } from "../../services/taskService"
import type { Task } from "../../types/Task.ts"
import { TaskStatus } from "../../types/enums/tasksEnum.ts"
import { ClipboardList, Clock, Bell, CircleX } from "lucide-react"
import { stringToISOFormat } from "../../services/utilities/dateUtilities.ts"
import { Spinner } from "../../components/Spinner.tsx"
import { Button } from "../../components/Button.tsx"
import { useState } from "react"
import { type SubmitEvent as ReactSubmitEvent } from "react"
import {  createNewTaskByAI } from "../../services/taskService.ts"


export function Index(){
    const { data, isLoading, isError } = useTasksData()
    const [isGeneratingTask, setIsGeneratingTask] = useState(false)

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

                    <p>Evento: {task.dataEvento}</p>
                    <p>Notificação em: COLOCAR DPS</p>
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

        try{
            setIsGeneratingTask(true)
            const response = await createNewTaskByAI(prompt)
            
        } finally{
            setIsGeneratingTask(false)
        }
    }

    // AI generate task component
    const AIGenerateTaskComponent = (
        <div className="ai-div">
            <h2>Crie suas tarefas com IA</h2>
            <p>
                Descreva o que você precisa fazer e deixe a 
                IA organizar suas tarefas!
            </p>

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
                    <h1>Olá, Arthur!</h1>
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
                {nextTasksComponentBody}
            </div>
        </div>
    )
}