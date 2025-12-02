// ============ TYPES ============

type StorageKey = string

// ============ LOCAL STORAGE ============

export function getLocal<T>(key: StorageKey, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue

  try {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch {
    return defaultValue
  }
}

export function setLocal<T>(key: StorageKey, value: T): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }
}

export function removeLocal(key: StorageKey): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.removeItem(key)
  } catch (error) {
    console.error('Failed to remove from localStorage:', error)
  }
}

// ============ SESSION STORAGE ============

export function getSession<T>(key: StorageKey, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue

  try {
    const item = window.sessionStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch {
    return defaultValue
  }
}

export function setSession<T>(key: StorageKey, value: T): void {
  if (typeof window === 'undefined') return

  try {
    window.sessionStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error('Failed to save to sessionStorage:', error)
  }
}

export function removeSession(key: StorageKey): void {
  if (typeof window === 'undefined') return

  try {
    window.sessionStorage.removeItem(key)
  } catch (error) {
    console.error('Failed to remove from sessionStorage:', error)
  }
}

