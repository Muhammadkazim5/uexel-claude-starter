import React, { useState, useEffect } from 'react'
import type { User, CreateUserPayload } from '../types'

interface UserFormProps {
  initialData?: User | null
  onSubmit: (payload: CreateUserPayload) => Promise<void>
  onCancel: () => void
}

export const UserForm: React.FC<UserFormProps> = ({ initialData, onSubmit, onCancel }) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<User['role']>('user')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (initialData) {
      setName(initialData.name)
      setEmail(initialData.email)
      setRole(initialData.role)
    }
  }, [initialData])

  const handleSubmit = async () => {
    try {
      setSubmitting(true)
      await onSubmit({ name, email, role })
      onCancel()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h2>{initialData ? 'Edit User' : 'Create User'}</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select value={role} onChange={(e) => setRole(e.target.value as User['role'])}>
        <option value="user">User</option>
        <option value="moderator">Moderator</option>
        <option value="admin">Admin</option>
      </select>

      <button onClick={handleSubmit} disabled={submitting}>
        {submitting ? 'Saving...' : 'Save'}
      </button>
      <button onClick={onCancel}>Cancel</button>
    </div>
  )
}
