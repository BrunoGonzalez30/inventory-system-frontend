import {createContext, useState, useContext, useEffect, useRef} from "react";
import { refreshAccessToken } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({children}) {
    const [accessToken, setAccessToken] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const yaSeEjecuto = useRef(false);

    useEffect(()=> {
        if (yaSeEjecuto.current) return;
        yaSeEjecuto.current = true;
        
        async function iniciarSesion() {
            try {
                const data = await refreshAccessToken()
                setAccessToken(data.data.accessToken)
            } catch (error) {
                console.log("no hay sesion iniciada", error.message)
            } finally {
                setIsLoading(false)
            }
        }
        iniciarSesion()
    }, [])

    return (
        <AuthContext.Provider value={{accessToken, setAccessToken, isLoading}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext);
}