// ============================================
// User Management — Types
// Sirf is feature ki types yahan hain
// Shared types ke liye: @/shared/types/
// ============================================

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'user' | 'moderator'
  isActive: boolean
  createdAt: string
}

export interface CreateUserPayload {
  name: string
  email: string
  role: User['role']
}

export type UpdateUserPayload = Partial<CreateUserPayload>

export interface UserFilters {
  search: string
  role: User['role'] | 'all'
  isActive: boolean | 'all'
}
