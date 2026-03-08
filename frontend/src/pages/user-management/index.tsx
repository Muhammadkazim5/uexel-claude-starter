// ============================================
// User Management — Page Entry Point
// Yeh file sirf hooks import kare aur layout kare
// Koi logic yahan NAHI — sab hooks mein hai
// ============================================

import React from 'react'
import { useUsers, useUserFilters, useUserForm } from './hooks'
import { UserTable } from './components/UserTable'
import { UserForm } from './components/UserForm'
import { UserFiltersBar } from './components/UserFiltersBar'

const UserManagementPage: React.FC = () => {
  const { users, loading, error, handleCreate, handleUpdate, handleDelete } = useUsers()
  const { filters, filteredUsers, updateFilter, resetFilters } = useUserFilters(users)
  const { isOpen, selectedUser, openCreate, openEdit, close } = useUserForm()

  if (loading) return <div>Loading users...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <div>
        <h1>User Management</h1>
        <button onClick={openCreate}>+ Add User</button>
      </div>

      <UserFiltersBar
        filters={filters}
        onFilterChange={updateFilter}
        onReset={resetFilters}
      />

      <UserTable
        users={filteredUsers}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      {isOpen && (
        <UserForm
          initialData={selectedUser}
          onSubmit={selectedUser
            ? (payload) => handleUpdate(selectedUser.id, payload)
            : handleCreate
          }
          onCancel={close}
        />
      )}
    </div>
  )
}

export default UserManagementPage
