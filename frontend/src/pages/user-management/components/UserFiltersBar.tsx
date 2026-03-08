import React from 'react'
import type { UserFilters } from '../types'

interface UserFiltersProps {
  filters: UserFilters
  onFilterChange: <K extends keyof UserFilters>(key: K, value: UserFilters[K]) => void
  onReset: () => void
}

export const UserFiltersBar: React.FC<UserFiltersProps> = ({ filters, onFilterChange, onReset }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or email..."
        value={filters.search}
        onChange={(e) => onFilterChange('search', e.target.value)}
      />

      <select
        value={filters.role}
        onChange={(e) => onFilterChange('role', e.target.value as UserFilters['role'])}
      >
        <option value="all">All Roles</option>
        <option value="admin">Admin</option>
        <option value="moderator">Moderator</option>
        <option value="user">User</option>
      </select>

      <select
        value={String(filters.isActive)}
        onChange={(e) => {
          const val = e.target.value
          onFilterChange('isActive', val === 'all' ? 'all' : val === 'true')
        }}
      >
        <option value="all">All Status</option>
        <option value="true">Active</option>
        <option value="false">Inactive</option>
      </select>

      <button onClick={onReset}>Reset</button>
    </div>
  )
}
