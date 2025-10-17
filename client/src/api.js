import axios from 'axios'
const api = axios.create({baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000'})
export const listGames = () => api.get('/api/games').then(r=>r.data)
export const createGame = (data) => api.post('/api/games', data).then(r=>r.data)
export const updateGame = (id, data) => api.put(`/api/games/${id}`, data).then(r=>r.data)
export const deleteGame = (id) => api.delete(`/api/games/${id}`)
