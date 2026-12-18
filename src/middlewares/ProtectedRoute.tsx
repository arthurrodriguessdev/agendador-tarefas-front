import { Navigate, Outlet } from "react-router-dom"
import { isAuthenticated } from "../services/authService.ts"
import { useEffect, useState } from "react"
import { Spinner } from "../components/Spinner.tsx"

export function ProtectedRoute() {
    const [authenticated, setAuthenticated] = useState<boolean|null>(null)
    
    useEffect(()=>{
        async function validateAuthentication(){
            try{
                const response = await isAuthenticated()
                setAuthenticated(response.authenticated)
                
            } catch{
                setAuthenticated(false)
            }
        }

        validateAuthentication()
    }, [])


    if(authenticated === null) {
        return <Spinner/>
    }

    if(!authenticated) {
        return <Navigate to="/auth/login/" replace />
    }

    return <Outlet />
}