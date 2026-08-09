import {useState} from 'react';

function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("kkasjs")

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
                type="button"
                className="w-full border border-gray-500 rounded-md px-3 py-2"> 
                {isLoading ? "Cargando..." : "Ingresar" }
            </button>

            {error && <p>{error}</p>}
        </div>
        </div>
    )
}

export default LoginPage;