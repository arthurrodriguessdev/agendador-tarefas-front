import { handleErrors } from "./handleErrorsAPI.ts"

const BASE_URL = "http://localhost:8083/api/v1"
type httpMethods = "POST" | "GET" | "DELETE" | "PUT" | "PATCH"

export async function callAPI(
    endpointURI: string, 
    isAuthenticated: boolean, 
    methodName: httpMethods,
    body?: any
){
    const headers: HeadersInit = {}

    if(body){
        headers["Content-Type"] = "application/json"
    }

    const response = await fetch(`${BASE_URL}${endpointURI}`, {
        headers,
        method: methodName,
        credentials: isAuthenticated || endpointURI.includes("/login")
            ? "include" // Sending values of the cookies
            : "same-origin",
        body: body != null ? JSON.stringify(body) : null
    })

    if(!response.ok) return handleErrors(response)
    if(response.status === 204) return null
    return await response.json()
}