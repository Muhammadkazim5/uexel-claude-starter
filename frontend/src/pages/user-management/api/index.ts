// ============================================
// User Management — API
// Sirf is feature ke backend calls yahan hain
// ============================================

import { apiClient } from '@/shared/lib/apiClient'
import type { User, CreateUserPayload, UpdateUserPayload } from '../types'

export const getUsers = async (): Promise<User[]> => {
  const res = await apiClient.get<{ data: User[] }>('/users')
  return res.data.data
}

export const getUserById = async (id: string): Promise<User> => {
  const res = await apiClient.get<{ data: User }>(`/users/${id}`)
  return res.data.data
}

export const createUser = async (payload: CreateUserPayload): Promise<User> => {
  const res = await apiClient.post<{ data: User }>('/users', payload)
  return res.data.data
}

export const updateUser = async (id: string, payload: UpdateUserPayload): Promise<User> => {
  const res = await apiClient.patch<{ data: User }>(`/users/${id}`, payload)
  return res.data.data
}

export const deleteUser = async (id: string): Promise<void> => {
  await apiClient.delete(`/users/${id}`)
}
