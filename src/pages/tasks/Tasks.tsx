import { Spinner } from "../../components/Spinner.tsx"
import { useTasksData } from "../../services/taskService.ts"
import { TaskStatus } from "../../types/enums/tasksEnum.ts"
import type { CreateTask, Task } from "../../types/Task.ts"
import { Modal } from "../../components/Modal.tsx"
import { useState, useEffect, type SubmitEvent as ReactSubmitEvent } from "react"
import { Button } from "../../components/Button.tsx"
import { createNewTask, deleteTask, cancelTask, reactivateTask } from "../../services/taskService.ts"
import { format } from "date-fns"
import { QueryClient, useQueryClient } from "@tanstack/react-query"
import { 
    EditIcon, 
    TrashIcon, 
    PlusIcon, 
    CircleOff, 
    RotateCcw 
} from "lucide-react"
import { Link } from "react-router-dom"
import { EmptyState } from "../../components/EmptyState.tsx"


function getClassNameStatusTaskBadge(statusTask: string):string{
    switch(statusTask){
        case TaskStatus.PENDENTE:
            return "badge warning"
        case TaskStatus.CANCELADO:
            return "badge error"
        case TaskStatus.NOTIFICADO:
            return "badge success"
        default:
            return "badge info"
    }
}

async function handlerFormNewTask(
    event: ReactSubmitEvent, 
    { 
        onClose, 
        setErrorMessage,
        queryClient,
    }: {
        onClose: ()=>void, 
        setErrorMessage: (message: string)=>void, 
        queryClient: QueryClient
    }
){
    event.preventDefault()
    const data = new FormData(event.currentTarget as HTMLFormElement)
    const dataEvento = data.get("dataEvento") as string

    const newTask: CreateTask = {
        nomeTarefa: data.get("nomeTarefa") as string,
        descricaoTarefa: data.get("descricaoTarefa") as string,
        dataEvento: format(dataEvento, "dd-MM-yyyy HH:mm:ss")
    }

    try{
        await createNewTask(newTask)
        queryClient.invalidateQueries({
            queryKey: ["all-tasks-data"]
        })

        onClose()

    } catch(error: any){
        setErrorMessage(error.message)
    }
}

function NewTask({ onClose }: {onClose: ()=>void}){
    const [errorMessage, setErrorMessage] = useState("")
    const queryClient = useQueryClient() // Cache manager

    return ( 
        <Modal onClose={onClose}>
            <div className="modal-header">
                <h2>Nova tarefa</h2>
            </div>

            <div className="modal-body">
                <form onSubmit={
                    (event) => handlerFormNewTask(
                        event, { onClose, setErrorMessage, queryClient })}>
                    
                    {errorMessage && (<p className="message error-message">{errorMessage}</p>)}
                    
                    <div className="fields-container">
                        <div className="label-input-div">
                            <label>Nome da tarefa:</label>
                            <input type="text" name="nomeTarefa" required/>
                        </div>

                        <div className="label-input-div">
                            <label>Descrição:</label>
                            <textarea maxLength={150} name="descricaoTarefa" required/>
                        </div>

                        <div className="label-input-div">
                            <label>Data do evento:</label>
                            <input type="datetime-local" name="dataEvento" required/>
                        </div>
                        <Button typeButton="submit">Criar Tarefa</Button>
                    </div>
                </form>         
            </div>
        </Modal>
    )
}

export function Tasks(){
    const [isCancelling, setIsCancelling] = useState<number|null>(null)
    const [isReactivating, setIsReactivating] = useState<number|null>(null)
    const [errorMessage, setErrorMessage] = useState("")
    const [successMessage, setSuccessMessage] = useState("")
    const [openModalCreateTask, setOpenModalCreateTask] = useState(false)
    const [isDeleting, setIsDeleting] = useState<number|null>(null)
    const { data, isLoading, isError } = useTasksData()
    const queryClient = useQueryClient()

    // Clear the success message in 2s
    useEffect(() => {
        if(!successMessage) return
        const timeout = setTimeout(() => {
            setSuccessMessage("")
        }, 2000)

        return () => clearTimeout(timeout)
    }, [successMessage])

    if(isLoading) return(<Spinner/>)
    if(isError) return(<h1>Erro ao fazer a requisição</h1>)

    function limparMensagens(){
        setErrorMessage("")
        setSuccessMessage("")
    }

    async function handlerDeleteTask(idTask: number, taskName: string){
        if(!confirm(`Tem certeza que deseja apagar a tarefa: ${taskName}?`)) return

        try{
            limparMensagens()
            setIsDeleting(idTask)

            await deleteTask(idTask)
            setSuccessMessage("Tarefa excluída com sucesso!")
            
            queryClient.invalidateQueries({
                queryKey: ["all-tasks-data"]
            })
        } catch(error: any){
            setErrorMessage(error.message)
        } finally{
            setIsDeleting(null)
        }
    }

    async function handlerCancelTask(idTask: number){
        if(!confirm("Tem certeza que deseja cancelar a tarefa? Ela NÃO será notificada.")) return

        try{
            limparMensagens()
            setIsCancelling(idTask)

            await cancelTask(idTask)
            setSuccessMessage("Tarefa cancelada com sucesso!")

            queryClient.invalidateQueries({
                queryKey: ["all-tasks-data"]
            })
        } catch(error: any){
            setErrorMessage(error.message)
        } finally{
            setIsCancelling(null)
        }
    }

    async function handlerReactivateTask(idTask: number){
        if(!confirm("Tem certeza que deseja reativar esta tarefa?")) return

        try{
            limparMensagens()
            setIsReactivating(idTask)

            await reactivateTask(idTask)
            setSuccessMessage("Tarefa reativada com sucesso!")

            queryClient.invalidateQueries({
                queryKey: ["all-tasks-data"]
            })
        } catch(error: any){
            setErrorMessage(error.message)
        } finally{
            setIsReactivating(null)
        }
    }

    const taskList = data?.map((task: Task)=>{
        return (
            <tr key={task.id}>
                <td>
                    <div className="table-actions">
                        {/* Task pending actions  */}
                        {task.status === TaskStatus.PENDENTE && (
                            <>
                                <Link to={""} className="action-edit">
                                    <EditIcon/>
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => handlerDeleteTask(task.id, task.nomeTarefa)}
                                    title="Excluir tarefa"
                                    className="action-delete"
                                    disabled={isDeleting !== null}
                                >
                                    <TrashIcon/>
                                </button>

                                <button
                                    type="button"
                                    className="div-cancel-task action-cancel"
                                    title="Cancelar tarefa"
                                    onClick={() => handlerCancelTask(task.id)}
                                    disabled={isCancelling !== null}
                                >
                                    <CircleOff/>
                                    <span>
                                        {isCancelling === task.id ? "Cancelando..." : "Cancelar"}
                                    </span>
                                </button>
                            </>
                        )}

                        {/* Task cancelled actions */}
                        {task.status === TaskStatus.CANCELADO && (
                            <>
                                <button
                                    type="button"
                                    onClick={() => handlerDeleteTask(task.id, task.nomeTarefa)}
                                    title="Excluir tarefa"
                                    className="action-delete"
                                    disabled={isDeleting !== null}
                                >
                                    <TrashIcon/>
                                </button>

                                <button
                                    type="button"
                                    className="div-reactivate-task action-reactivate"
                                    title="Reativar tarefa"
                                    onClick={() => handlerReactivateTask(task.id)}
                                    disabled={isReactivating !== null}
                                >
                                    <RotateCcw/>
                                    <span>
                                        {isReactivating === task.id ? "Reativando..." : "Reativar"}
                                    </span>
                                </button>
                            </>
                        )}
                    </div>
                </td>
                <td>{task.nomeTarefa}</td>
                <td>{task.descricaoTarefa}</td>
                <td>{task.dataCriacao}</td>
                <td>{task.dataEvento}</td>
                <td>
                    <span className={getClassNameStatusTaskBadge(task.status)}>
                        {task.status}
                    </span>
                </td>
            </tr>
        )})

    return(
        <div>
            {errorMessage && (<p className="message error-message">{errorMessage}</p>)}
            {successMessage && (<p className="message success-message">{successMessage}</p>)}
            <div className="sub-header-div">
                <h1>Tarefas</h1>
                <Button 
                    className="btn-default add" 
                    onClick={()=> setOpenModalCreateTask(true)}>
                        <PlusIcon/> Nova Tarefa
                </Button>
            </div>

            <div>
                <table>
                    <thead>
                        <tr>
                            <th>Ações</th>
                            <th>Nome</th>
                            <th>Descrição</th>
                            <th>Data de Criação</th>
                            <th>Agendada Para</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {taskList.length > 0 ? (taskList) : (
                            <tr>
                                <td colSpan={6}>
                                    <EmptyState>
                                        <p>Nenhuma tarefa encontrada.</p>
                                        <span>Comece criando sua primeira tarefa!</span>
                                    </EmptyState>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            {openModalCreateTask && <NewTask onClose={()=>setOpenModalCreateTask(false)}/>}
        </div>
    )
}