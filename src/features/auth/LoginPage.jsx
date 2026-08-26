import {useState} from 'react';
import {login} from "../../api/auth.js";
import {useAuth} from "../../context/AuthContext.jsx";
import {useNavigate} from "react-router-dom";

function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")
    const {setAccessToken} = useAuth()
    const navigate = useNavigate()

    async function handleLogin() {
        setIsLoading(true)
        setError("")

        try {
            const data = await login(email, password)
            setAccessToken(data.data.accessToken)
            navigate("/dashboard")
        } catch (error) {
            setError(error.message)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen ">
        <div className="flex flex-col gap-3 w-80"> 
            <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-1">
                    Email
                </label>
            <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ingrese su email"
                className= "w-full border border-gray-500 rounded-md px-3 py-2"
            />
            </div>

            <div>
                <label htmlFor="password" className="block text-sm text-gray-700 mb-1">
                    Password
                </label>
            <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingrese su contraseña"
                className= "w-full border border-gray-500 rounded-md px-3 py-2"

            />
            </div>

            <button
                type="button" className="w-full border border-gray-500 rounded-md px-3 py-2" onClick={handleLogin}> 
                {isLoading ? "Cargando..." : "Ingresar" }
            </button>

            {error && <p>{error}</p>}
        </div>
        </div>
    )
}

export default LoginPage;