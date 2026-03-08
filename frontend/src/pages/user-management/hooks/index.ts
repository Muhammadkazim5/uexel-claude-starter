// ============================================
// User Management — Hooks (React Query)
// useState+useEffect se API call FORBIDDEN
// ============================================

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../api'
import type { User, CreateUserPayload, UpdateUserPayload, UserFilters } from '../types'
import { useMemo } from 'react'

export const USERS_KEY = ['users'] as const

// ✅ List fetch
export const useUsers = () => {
  return useQuery({
    queryKey: USERS_KEY,
    queryFn: getUsers,
  })
}

// ✅ Single user fetch
export const useUser = (id: string) => {
  return useQuery({
    queryKey: [...USERS_KEY, id],
    queryFn: () => getUserById(id),
    enabled: !!id,
  })
}

// ✅ Create
export const useCreateUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateUserPayload) => createUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_KEY })
    },
  })
}

// ✅ Update
export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateUserPayload }) =>
      updateUser(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_KEY })
    },
  })
}

// ✅ Delete
export const useDeleteUser = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_KEY })
    },
  })
}

// ✅ Client-side filter logic (local state — React Query data ke upar)
export const useUserFilters = (users: User[] = []) => {
  const [filters, setFilters] = useState<UserFilters>({
    search: '',
    role: 'all',
    isActive: 'all',
  })

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email.toLowerCase().includes(filters.search.toLowerCase())
      const matchesRole = filters.role === 'all' || user.role === filters.role
      const matchesActive = filters.isActive === 'all' || user.isActive === filters.isActive
      return matchesSearch && matchesRole && matchesActive
    })
  }, [users, filters])

  const updateFilter = <K extends keyof UserFilters>(key: K, value: UserFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return { filters, filteredUsers, updateFilter, resetFilters: () => setFilters({ search: '', role: 'all', isActive: 'all' }) }
}

// ✅ Modal state (local — Redux nahi chahiye iske liye)
export const useUserModal = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState<User | null>(null)

  return {
    isOpen,
    selected,
    openCreate: () => { setSelected(null); setIsOpen(true) },
    openEdit: (user: User) => { setSelected(user); setIsOpen(true) },
    close: () => { setSelected(null); setIsOpen(false) },
  }
}
