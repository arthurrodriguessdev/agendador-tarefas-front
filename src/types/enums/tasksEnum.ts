export enum TaskStatus{
    PENDENTE = "PENDENTE",
    NOTIFICADO = "NOTIFICADO",
    CANCELADO = "CANCELADO"
}

export type TaskStatusFilter = TaskStatus | "TODAS"