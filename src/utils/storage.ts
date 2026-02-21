/**
 * LocalStorage 封装工具
 * 提供类型安全的本地存储操作
 */

/**
 * Storage 接口
 */
interface IStorage {
  get<T>(key: string, defaultValue: T): T
  set<T>(key: string, value: T): void
  remove(key: string): void
  clear(): void
  has(key: string): boolean
  keys(): string[]
  size(): number
}

/**
 * 从 LocalStorage 获取数据
 * @param key 存储键名
 * @param defaultValue 默认值
 * @returns 存储的数据或默认值
 */
export function getStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue

  try {
    const item = window.localStorage.getItem(key)
    return item ? (JSON.parse(item) as T) : defaultValue
  } catch (error) {
    console.error(`Error reading from localStorage (key: ${key}):`, error)
    return defaultValue
  }
}

/**
 * 向 LocalStorage 保存数据
 * @param key 存储键名
 * @param value 要存储的值
 */
export function setStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return

  try {
    const serialized = JSON.stringify(value)
    window.localStorage.setItem(key, serialized)
  } catch (error) {
    console.error(`Error writing to localStorage (key: ${key}):`, error)

    // 处理配额超限错误
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.warn('LocalStorage quota exceeded, attempting to clear old data...')
      clearOldEntries()
      // 重试一次
      try {
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch {
        console.error('Failed to save data after clearing old entries')
      }
    }
  }
}

/**
 * 从 LocalStorage 删除数据
 * @param key 存储键名
 */
export function removeStorage(key: string): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.removeItem(key)
  } catch (error) {
    console.error(`Error removing from localStorage (key: ${key}):`, error)
  }
}

/**
 * 清空所有数据
 */
export function clearStorage(): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.clear()
  } catch (error) {
    console.error('Error clearing localStorage:', error)
  }
}

/**
 * 检查键是否存在
 * @param key 存储键名
 * @returns 是否存在
 */
export function hasStorage(key: string): boolean {
  if (typeof window === 'undefined') return false

  try {
    return window.localStorage.getItem(key) !== null
  } catch {
    return false
  }
}

/**
 * 获取所有键名
 * @returns 键名数组
 */
export function getStorageKeys(): string[] {
  if (typeof window === 'undefined') return []

  try {
    return Object.keys(window.localStorage)
  } catch (error) {
    return []
  }
}

/**
 * 获取存储数量
 * @returns 存储的项数
 */
export function getStorageSize(): number {
  if (typeof window === 'undefined') return 0

  try {
    return window.localStorage.length
  } catch (error) {
    return 0
  }
}

/**
 * 获取存储大小（字节）
 * @returns 存储大小
 */
export function getStorageBytes(): number {
  if (typeof window === 'undefined') return 0

  try {
    let total = 0
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i)
      if (key) {
        const value = window.localStorage.getItem(key) || ''
        total += key.length + value.length
      }
    }
    return total
  } catch {
    return 0
  }
}

/**
 * 清除旧的条目（保留最近访问的）
 */
function clearOldEntries(): void {
  if (typeof window === 'undefined') return

  try {
    const entries: Array<{ key: string; timestamp: number }> = []

    // 查找所有带时间戳的条目
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i)
      if (key && key.startsWith('todo-')) {
        try {
          const value = JSON.parse(window.localStorage.getItem(key) || '{}')
          if (value._timestamp) {
            entries.push({ key, timestamp: value._timestamp })
          }
        } catch {
          // 忽略解析错误
        }
      }
    }

    // 按时间戳排序，删除最旧的 20%
    entries.sort((a, b) => a.timestamp - b.timestamp)
    const toRemove = Math.ceil(entries.length * 0.2)

    for (let i = 0; i < toRemove; i++) {
      window.localStorage.removeItem(entries[i].key)
    }
  } catch (error) {
    // 忽略错误
  }
}

/**
 * Storage 类
 * 提供面向对象的存储接口
 */
export class Storage implements IStorage {
  constructor(private prefix: string = '') {}

  /**
   * 获取完整的键名
   */
  private getKey(key: string): string {
    return this.prefix ? `${this.prefix}:${key}` : key
  }

  get<T>(key: string, defaultValue: T): T {
    return getStorage(this.getKey(key), defaultValue)
  }

  set<T>(key: string, value: T): void {
    setStorage(this.getKey(key), value)
  }

  remove(key: string): void {
    removeStorage(this.getKey(key))
  }

  clear(): void {
    const keys = getStorageKeys()
    keys.forEach((key) => {
      if (key.startsWith(this.prefix)) {
        removeStorage(key)
      }
    })
  }

  has(key: string): boolean {
    return hasStorage(this.getKey(key))
  }

  keys(): string[] {
    const allKeys = getStorageKeys()
    return allKeys
      .filter((key) => key.startsWith(this.prefix))
      .map((key) => key.slice(this.prefix.length + 1))
  }

  size(): number {
    return this.keys().length
  }
}

/**
 * 创建带前缀的存储实例
 * @param prefix 键名前缀
 * @returns Storage 实例
 */
export function createStorage(prefix: string): Storage {
  return new Storage(prefix)
}

// 导出默认的 todo 存储实例
export const todoStorage = new Storage('todo')
