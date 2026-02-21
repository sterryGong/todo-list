import { useContext } from 'react'
import { AppContext } from '@/contexts/AppContext'

/**
 * 应用状态 Hook
 * 提供应用全局状态和操作
 * @returns 上下文值
 * @throws 如果在 AppProvider 外使用会抛出错误
 */
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
