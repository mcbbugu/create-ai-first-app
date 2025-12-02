'use client'

import { useState, useEffect } from 'react'
import { apiGet, apiPost, apiDelete } from '@/api'

// ============ TYPES ============

interface User {
  id: number
  name: string
  email: string
  username: string
  phone?: string
  website?: string
}

interface CreateUserDTO {
  name: string
  email: string
}

// ============ API ============

async function fetchUsersAPI(): Promise<User[]> {
  return apiGet<User[]>('/users')
}

async function createUserAPI(data: CreateUserDTO): Promise<User> {
  return apiPost<User>('/users', data)
}

async function deleteUserAPI(id: number): Promise<void> {
  return apiDelete<void>(`/users/${id}`)
}

// ============ LOGIC ============

function useUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadUsers = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchUsersAPI()
      setUsers(data.slice(0, 5))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const addUser = async (data: CreateUserDTO) => {
    try {
      const newUser = await createUserAPI(data)
      setUsers([newUser, ...users])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create user')
    }
  }

  const deleteUser = async (id: number) => {
    try {
      await deleteUserAPI(id)
      setUsers(users.filter((u) => u.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete user')
    }
  }

  return { users, loading, error, addUser, deleteUser, reload: loadUsers }
}

// ============ UI ============

export function UserList() {
  const { users, loading, error, addUser, deleteUser, reload } = useUsers()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email) return

    addUser({ name, email })
    setName('')
    setEmail('')
  }

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>加载中...</div>
  }

  if (error) {
    return (
      <div style={{ padding: '1rem', background: '#fee', borderRadius: '4px' }}>
        <p style={{ color: '#c00' }}>错误: {error}</p>
        <button onClick={reload} style={{ marginTop: '0.5rem' }}>
          重试
        </button>
      </div>
    )
  }

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="姓名"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="邮箱"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">添加用户</button>
      </form>

      <div>
        {users.map((user) => (
          <div key={user.id} className="card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            {user.phone && (
              <p style={{ fontSize: '0.875rem', color: '#666' }}>
                电话: {user.phone}
              </p>
            )}
            <button
              className="secondary"
              onClick={() => deleteUser(user.id)}
              style={{ marginTop: '0.5rem' }}
            >
              删除
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

