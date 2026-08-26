import { refreshAccessToken } from "./auth"

export async function apiFetch(endpoint, options = {}, accessToken, setAccessToken) {
    let response = await fetch(`http://localhost:3000${endpoint}`, {
        ...options,
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            ...(accessToken ? { 'Authorization': `Bearer ${accessToken}` } : {}),
        },
    })


    if (response.status === 401) {
        const refreshData = await refreshAccessToken()
        const newToken = refreshData.data.accessToken
        setAccessToken(newToken)

        response = await fetch(`http://localhost:3000${endpoint}`, {
        ...options,
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${newToken}`
        },
    })
    }


    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error.message)
    }

    return data
}