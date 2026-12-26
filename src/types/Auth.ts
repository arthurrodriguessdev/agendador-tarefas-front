export interface LoginDTO{
    email: string,
    senha: string
}

export interface RegisterDTO{
    nome: string,
    email: string,
    senha: string
}

export interface AuthenticatedUser{
    nome: string
}