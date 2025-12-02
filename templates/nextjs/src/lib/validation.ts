// ============ TYPES ============

export interface ValidationError {
  field: string
  message: string
}

// ============ VALIDATORS ============

export function isEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function isPhone(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone)
}

export function minLength(str: string, min: number): boolean {
  return str.length >= min
}

export function maxLength(str: string, max: number): boolean {
  return str.length <= max
}

export function inRange(num: number, min: number, max: number): boolean {
  return num >= min && num <= max
}

// ============ ASSERT ============

export function assert(condition: boolean, message: string): asserts condition {
  if (!condition) {
    throw new Error(message)
  }
}

export function assertEmail(email: string, fieldName = 'Email'): asserts email {
  assert(!!email, `${fieldName} is required`)
  assert(isEmail(email), `${fieldName} is invalid`)
}

export function assertMinLength(
  str: string,
  min: number,
  fieldName = 'Field'
): asserts str {
  assert(!!str, `${fieldName} is required`)
  assert(minLength(str, min), `${fieldName} must be at least ${min} characters`)
}

// ============ VALIDATION HELPERS ============

export function validate<T>(
  data: T,
  rules: Record<keyof T, (value: any) => string | null>
): ValidationError[] {
  const errors: ValidationError[] = []

  for (const field in rules) {
    const error = rules[field](data[field])
    if (error) {
      errors.push({ field: field as string, message: error })
    }
  }

  return errors
}

