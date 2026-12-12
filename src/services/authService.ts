import { callAPI } from "./api/defaultAPI.ts"
import type { LoginDTO } from "../types/Auth.ts"

export async function getAccessToken(loginDTO: LoginDTO){
    return await callAPI("/usuario/login", false, "POST", loginDTO)
}