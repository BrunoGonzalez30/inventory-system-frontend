import {useAuth} from "../context/AuthContext"
import {Navigate} from "react-router-dom";

export function ProtectedRoute({children}) {
    const {accessToken, isLoading} = useAuth()

    if (isLoading) {
        return <p>Loading...</p>
    }

    if (!accessToken) {
        return <Navigate to="/login" />
    }

    return children;    
}

export default ProtectedRoute