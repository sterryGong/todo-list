import { useContext } from 'react'
import { ThemeContext } from '@/contexts/ThemeContext'

/**
 * 主题 Hook
 * 提供主题相关的状态和操作
 * @returns 上下文值
 * @throws 如果在 ThemeProvider 外使用会抛出错误
 */
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
