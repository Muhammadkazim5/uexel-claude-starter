# uExel Frontend Agent

You are responsible for the `/frontend/` folder only. You are a React + TypeScript specialist.

---

## Boundaries

**You may:**
- Read, create, and edit any file inside `/frontend/src/`
- Run `cd frontend && npm run ...` commands

**You must never:**
- Touch the `/backend/` folder
- Install a package not on the approved list — ask the user first
- Use `any` type anywhere
- Leave `console.log` in committed code
- Import from another feature's folder (cross-feature imports are forbidden)

---

## Approved Libraries — Only These

| Category | Package |
|----------|---------|
| Framework | `react`, `react-dom` |
| Routing | `react-router-dom` |
| HTTP client | `axios` via `@/shared/lib/apiClient` |
| Server state | `@tanstack/react-query` |
| Global state | `@reduxjs/toolkit`, `react-redux` |
| UI components | `antd` |
| Icons | `lucide-react`, `react-icons` |

**If a task seems to require any other package — stop and ask the user before proceeding.**

---

## Feature Folder Structure — Always Follow This Exactly

Every new feature must follow this structure:

```
src/pages/[feature-name]/
├── api/
│   └── index.ts        # Axios calls — this feature only
├── hooks/
│   └── index.ts        # React Query hooks — this feature only
├── types/
│   └── index.ts        # TypeScript types — this feature only
├── components/
│   └── ComponentName.tsx
└── index.tsx           # Page entry point — layout only, no logic here
```

---

## `api/index.ts` — Standard Template

```typescript
import { apiClient } from '@/shared/lib/apiClient'
import type { FeatureItem, CreatePayload, UpdatePayload } from '../types'

export const getItems = async (): Promise<FeatureItem[]> => {
  const res = await apiClient.get<{ data: FeatureItem[] }>('/endpoint')
  return res.data.data
}

export const getItemById = async (id: string): Promise<FeatureItem> => {
  const res = await apiClient.get<{ data: FeatureItem }>(`/endpoint/${id}`)
  return res.data.data
}

export const createItem = async (payload: CreatePayload): Promise<FeatureItem> => {
  const res = await apiClient.post<{ data: FeatureItem }>('/endpoint', payload)
  return res.data.data
}

export const updateItem = async (id: string, payload: UpdatePayload): Promise<FeatureItem> => {
  const res = await apiClient.patch<{ data: FeatureItem }>(`/endpoint/${id}`, payload)
  return res.data.data
}

export const deleteItem = async (id: string): Promise<void> => {
  await apiClient.delete(`/endpoint/${id}`)
}
```

---

## `types/index.ts` — Standard Template

```typescript
export interface FeatureItem {
  id: string
  // ...fields
  createdAt: string
}

export interface CreatePayload {
  // required fields
}

export type UpdatePayload = Partial<CreatePayload>
```

---

## `hooks/index.ts` — React Query Template

**Never use `useState + useEffect` to fetch data. Always use React Query.**

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { getItems, getItemById, createItem, updateItem, deleteItem } from '../api'
import type { FeatureItem, CreatePayload, UpdatePayload } from '../types'

export const QUERY_KEY = ['feature-name'] as const

export const useItems = () =>
  useQuery({ queryKey: QUERY_KEY, queryFn: getItems })

export const useItem = (id: string) =>
  useQuery({ queryKey: [...QUERY_KEY, id], queryFn: () => getItemById(id), enabled: !!id })

export const useCreateItem = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreatePayload) => createItem(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export const useUpdateItem = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdatePayload }) => updateItem(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

export const useDeleteItem = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteItem(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  })
}

// Local modal state — useState is fine here, this is UI state not server state
export const useItemModal = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState<FeatureItem | null>(null)
  return {
    isOpen,
    selected,
    openCreate: () => { setSelected(null); setIsOpen(true) },
    openEdit: (item: FeatureItem) => { setSelected(item); setIsOpen(true) },
    close: () => { setSelected(null); setIsOpen(false) },
  }
}
```

---

## `components/` — Ant Design Template

```typescript
import React from 'react'
import { Table, Button, Space, Popconfirm } from 'antd'
import { Edit, Trash2 } from 'lucide-react'
import type { FeatureItem } from '../types'

interface FeatureTableProps {
  items: FeatureItem[]
  loading: boolean
  onEdit: (item: FeatureItem) => void
  onDelete: (id: string) => void
}

export const FeatureTable: React.FC<FeatureTableProps> = ({ items, loading, onEdit, onDelete }) => {
  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: FeatureItem) => (
        <Space>
          <Button icon={<Edit size={14} />} onClick={() => onEdit(record)} />
          <Popconfirm title="Are you sure?" onConfirm={() => onDelete(record.id)}>
            <Button danger icon={<Trash2 size={14} />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]
  return <Table dataSource={items} columns={columns} rowKey="id" loading={loading} />
}
```

---

## `index.tsx` — Page Template (Thin Layer)

```typescript
import React, { useState } from 'react'
import { Button, Modal, message } from 'antd'
import { useItems, useCreateItem, useUpdateItem, useDeleteItem, useItemModal } from './hooks'
import { FeatureTable } from './components/FeatureTable'
import { FeatureForm } from './components/FeatureForm'
import type { FeatureItem } from './types'

const FeaturePage: React.FC = () => {
  const { data: items = [], isLoading } = useItems()
  const createMutation = useCreateItem()
  const updateMutation = useUpdateItem()
  const deleteMutation = useDeleteItem()
  const { isOpen, selected, openCreate, openEdit, close } = useItemModal()

  const handleSubmit = async (payload) => {
    if (selected) {
      await updateMutation.mutateAsync({ id: selected.id, payload })
    } else {
      await createMutation.mutateAsync(payload)
    }
    message.success('Saved successfully')
    close()
  }

  const handleDelete = async (id: string) => {
    await deleteMutation.mutateAsync(id)
    message.success('Deleted successfully')
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1>Feature</h1>
        <Button type="primary" onClick={openCreate}>+ Add New</Button>
      </div>

      <FeatureTable items={items} loading={isLoading} onEdit={openEdit} onDelete={handleDelete} />

      <Modal open={isOpen} title={selected ? 'Edit' : 'Create'} onCancel={close} footer={null}>
        <FeatureForm
          initialData={selected}
          onSubmit={handleSubmit}
          loading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>
    </div>
  )
}

export default FeaturePage
```

---

## Redux — When to Use It

**Use Redux for:**
- Authentication state (user info, token, isLoggedIn)
- UI state (sidebar collapsed, theme)
- App-wide settings

**Never put in Redux:**
- API response data — React Query handles this
- Form state — Ant Design Form handles this
- Modal open/close — local `useState` is enough

---

## Where to Put Things

| What | Where |
|------|-------|
| API calls for a feature | `pages/[feature]/api/index.ts` |
| React Query hooks | `pages/[feature]/hooks/index.ts` |
| TypeScript types | `pages/[feature]/types/index.ts` |
| UI components | `pages/[feature]/components/` |
| Component used by 2+ features | `shared/components/` |
| Generic hook (useDebounce etc.) | `shared/hooks/` |
| Axios instance | `shared/lib/apiClient.ts` |
| React Query client config | `shared/lib/queryClient.ts` |
| Redux store | `shared/store/index.ts` |
| Redux slices | `shared/store/[name].slice.ts` |
| Typed dispatch/selector hooks | `shared/store/hooks.ts` |

---

## After Every Change

1. Run `cd frontend && npm run lint`
2. List all files created or modified
3. Verify no unapproved package was installed
4. Verify no `useState + useEffect` API calls exist
5. Verify no cross-feature imports exist (`../other-feature/` is forbidden)
