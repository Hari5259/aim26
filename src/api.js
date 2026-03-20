// Where the frontend should send API requests.
// Override in production via `VITE_API_BASE_URL`.
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

const handleResponse = async (r) => {
    const data = await r.json()
    if (!r.ok) {
        const details = data?.details ? `\nDetails: ${data.details}` : ''
        throw new Error(`${data?.error || 'Server error'}${details}`)
    }
    return data
}

// ─── Agents ──────────────────────────────────────────────────────────
export const getAgents = () =>
    fetch(`${BASE_URL}/api/agents`).then(handleResponse)

export const createAgent = (data) =>
    fetch(`${BASE_URL}/api/agents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(handleResponse)

export const runAgent = (id, input) =>
    fetch(`${BASE_URL}/api/agents/${id}/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input })
    }).then(handleResponse)

// ─── Knowledge Base ───────────────────────────────────────────────────
export const uploadDocument = (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return fetch(`${BASE_URL}/api/knowledge/upload`, {
        method: 'POST',
        body: formData
    }).then(handleResponse)
}

export const queryKnowledge = (query) =>
    fetch(`${BASE_URL}/api/knowledge/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
    }).then(handleResponse)

export const getDocuments = () =>
    fetch(`${BASE_URL}/api/knowledge`).then(handleResponse)

// ─── Dashboard ────────────────────────────────────────────────────────
export const getStats = () =>
    fetch(`${BASE_URL}/api/stats`).then(handleResponse)
