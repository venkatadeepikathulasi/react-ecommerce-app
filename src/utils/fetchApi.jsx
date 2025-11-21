const api = import.meta.env.VITE_API_URL
export const fetchApi = async () => {
    const response = await fetch(api)
    const data = await response.json()
    return data;
}