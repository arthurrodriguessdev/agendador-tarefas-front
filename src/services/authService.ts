import { callAPI } from "./api/defaultAPI.ts"
import type { LoginDTO, RegisterDTO } from "../types/Auth.ts"

export async function getAccessToken(loginDTO: LoginDTO){
    return await callAPI("/usuarios/login", false, "POST", loginDTO)
}

export async function userRegister(registerUserDTO: RegisterDTO){
    return await callAPI("/usuarios", false, "POST", registerUserDTO)
}

export async function isAuthenticated(){
    return await callAPI("/usuarios/auth/validate", true, "GET")
}