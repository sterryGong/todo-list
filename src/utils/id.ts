/**
 * 生成唯一ID
 * @returns 唯一标识符
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * 生成带前缀的唯一ID
 * @param prefix 前缀
 * @returns 带前缀的唯一标识符
 */
export function generateIdWithPrefix(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
