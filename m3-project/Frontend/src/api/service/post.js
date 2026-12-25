import api from '../api'
import endpoint from '../endpoint'

export const postList = async (search = '') => {
  const response = await api.get(endpoint.posts.list, {
    params: search.trim() ? { search: search.trim() } : {},
  })
  return response.data
}

export const postCreate = async (data) => {
  const response = await api.post(endpoint.posts.create, data)
  return response.data
}

export const postDetails = async (id) => {
  const response = await api.get(endpoint.posts.details(id))
  return response.data
}

export const postUpdate = async (id, data) => {
  const response = await api.put(endpoint.posts.update(id), data)
  return response.data
}

export const postDelete = async (id) => {
  const response = await api.delete(endpoint.posts.delete(id))
  return response.data
}
