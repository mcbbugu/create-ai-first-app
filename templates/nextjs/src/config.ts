// ============ ENVIRONMENT ============

export const IS_DEV = process.env.NODE_ENV === 'development'
export const IS_PROD = process.env.NODE_ENV === 'production'
export const IS_TEST = process.env.NODE_ENV === 'test'

// ============ CONFIG ============

export const CONFIG = {
  api: {
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://jsonplaceholder.typicode.com',
    timeout: 10000,
    retries: 3,
  },
  
  app: {
    name: 'AI-First App',
    version: '1.0.0',
    description: '使用 AI-First 编码规范构建',
  },
  
  ui: {
    pageSize: 20,
    toastDuration: 3000,
  },
  
  features: {
    enableMockData: IS_DEV,
    enableDebugMode: IS_DEV,
  },
} as const

// ============ EXPORTS ============

export type AppConfig = typeof CONFIG

