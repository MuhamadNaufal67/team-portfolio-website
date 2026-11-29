// Service layer API (SCRUM-41). Base URL diambil dari .env (lihat .env.example).
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000/api'

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!response.ok) {
    throw new Error(`Request gagal (${response.status})`)
  }
  return response.json()
}

// Endpoint sesuai SCRUM-38
export const getProjects = () => request('/projects')
export const getProject = (id) => request(`/projects/${id}`)
export const getMembers = () => request('/members')
export const sendContact = (payload) =>
  request('/contact', { method: 'POST', body: JSON.stringify(payload) })
