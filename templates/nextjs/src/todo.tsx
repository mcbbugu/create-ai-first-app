'use client'

import { useState } from 'react'

// ============ TYPES ============

interface Todo {
  id: string
  title: string
  completed: boolean
  createdAt: Date
}

interface CreateTodoDTO {
  title: string
}

// ============ STATE ============

const MOCK_TODOS: Todo[] = [
  {
    id: '1',
    title: '学习 AI-First 编码规范',
    completed: false,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    title: '创建第一个 AI-First 项目',
    completed: true,
    createdAt: new Date('2024-01-02'),
  },
]

// ============ LOGIC ============

function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(MOCK_TODOS)

  const addTodo = (data: CreateTodoDTO) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title: data.title,
      completed: false,
      createdAt: new Date(),
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  return { todos, addTodo, toggleTodo, deleteTodo }
}

// ============ UI ============

export function TodoList() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
  const [title, setTitle] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title) return

    addTodo({ title })
    setTitle('')
  }

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="新待办事项..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">添加</button>
      </form>

      <div>
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="card"
            style={{
              borderLeftColor: todo.completed ? '#10b981' : '#0070f3',
              opacity: todo.completed ? 0.7 : 1,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                style={{ width: 'auto', cursor: 'pointer' }}
              />
              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                  }}
                >
                  {todo.title}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#666' }}>
                  创建于: {todo.createdAt.toLocaleDateString()}
                </p>
              </div>
              <button
                className="secondary"
                onClick={() => deleteTodo(todo.id)}
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

