const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  const contentType = response.headers.get('content-type') || ''
  const data = contentType.includes('application/json') ? await response.json() : await response.text()

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed with status ${response.status}`)
    error.response = { status: response.status, data }
    throw error
  }

  return { data }
}

const api = {
  get(path, config = {}) {
    const query = new URLSearchParams(config.params || {}).toString()
    return request(query ? `${path}?${query}` : path)
  },
  post(path, data) {
    return request(path, { method: 'POST', body: JSON.stringify(data) })
  },
  put(path, data) {
    return request(path, { method: 'PUT', body: JSON.stringify(data) })
  },
  delete(path) {
    return request(path, { method: 'DELETE' })
  },
}

export default api
