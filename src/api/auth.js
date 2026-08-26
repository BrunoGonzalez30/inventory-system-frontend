import {apiFetch} from "./client.js"

export async function login(email, password) {
    return apiFetch("/api/auth/login", {method: "POST", body: JSON.stringify({email, password})})
}

export async function refreshAccessToken() {
    const response = await fetch("http://localhost:3000/api/auth/refresh", {
        method: "POST",
        credentials: "include",
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error.message)
    }

    return data
}

export async function logout() {
    return apiFetch("/api/auth/logout", {method: "POST"})
}