// ============ TYPES ============

interface ApiError {
  message: string
  code?: string
  status?: number
}

interface FetchOptions extends RequestInit {
  timeout?: number
}

import { CONFIG } from './config'

// ============ CONSTANTS ============

const API_BASE_URL = CONFIG.api.baseURL
const API_TIMEOUT = CONFIG.api.timeout

// ============ ERROR HANDLING ============

class ApiException extends Error {
  status: number
  code?: string

  constructor(message: string, status: number, code?: string) {
    super(message)
    this.name = 'ApiException'
    this.status = status
    this.code = code
  }
}

function handleApiError(error: unknown): never {
  if (error instanceof ApiException) {
    throw error
  }
  
  if (error instanceof Error) {
    throw new ApiException(error.message, 500)
  }
  
  throw new ApiException('Unknown error', 500)
}

// ============ API CLIENT ============

async function fetchWithTimeout(
  url: string,
  options: FetchOptions = {}
): Promise<Response> {
  const { timeout = API_TIMEOUT, ...fetchOptions } = options

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
    })
    clearTimeout(timeoutId)
    return response
  } catch (error) {
    clearTimeout(timeoutId)
    if ((error as Error).name === 'AbortError') {
      throw new ApiException('Request timeout', 408)
    }
    throw error
  }
}

export async function apiRequest<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`

  try {
    const response = await fetchWithTimeout(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new ApiException(
        errorData.message || `HTTP ${response.status}`,
        response.status,
        errorData.code
      )
    }

    return await response.json()
  } catch (error) {
    return handleApiError(error)
  }
}

// ============ HTTP METHODS ============

export async function apiGet<T>(endpoint: string): Promise<T> {
  return apiRequest<T>(endpoint, { method: 'GET' })
}

export async function apiPost<T>(endpoint: string, data: unknown): Promise<T> {
  return apiRequest<T>(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function apiPut<T>(endpoint: string, data: unknown): Promise<T> {
  return apiRequest<T>(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function apiDelete<T>(endpoint: string): Promise<T> {
  return apiRequest<T>(endpoint, { method: 'DELETE' })
}

// ============ EXPORTS ============

export { ApiException }
export type { ApiError, FetchOptions }

