import { useQuery } from "@tanstack/react-query"
import { callAPI } from "./api/defaultAPI.ts"
import type { CreateTask } from "../types/Task.ts"

export async function getAllTasks(){
    return await callAPI("/tarefas", true, "GET")
}

export async function createNewTask(newTask: CreateTask){
    return await callAPI("/tarefas", true, "POST", newTask)
}

export async function deleteTask(idTask: number){
    return await callAPI(`/tarefas/${idTask}`, true, "DELETE")
}

export async function createNewTaskByAI(prompt: string){
    const body = {'prompt': prompt}
    return await callAPI("/tarefas/gerar", true, "POST", body)
}

export async function cancelTask(idTask: number){
    return await callAPI(`/tarefas/${idTask}/cancelar`, true, "PATCH")
}

export async function reactivateTask(idTask: number){
    return await callAPI(`/tarefas/${idTask}/reativar`, true, "PATCH")
}

export function useTasksData(){
    return useQuery({
        queryFn: getAllTasks,
        queryKey: ["all-tasks-data"],
    })
}