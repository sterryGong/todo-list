import { useTheme } from '@/hooks'
import { Sun, Moon, CheckCircle2, Menu } from 'lucide-react'

interface HeaderProps {
  onMenuClick?: () => void
}

/**
 * 应用头部组件
 * 包含应用标题和主题切换按钮
 */
export function Header({ onMenuClick }: HeaderProps) {
  const { setTheme, isDark } = useTheme()

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg dark:border-dark-700 dark:bg-dark-900/80">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        {/* 左侧：菜单按钮 + Logo + 标题 */}
        <div className="flex items-center gap-3">
          {/* 移动端菜单按钮 */}
          {onMenuClick && (
            <button
              onClick={onMenuClick}
              className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-dark-800 transition-colors"
              aria-label="打开菜单"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 dark:from-primary-400 dark:to-primary-500">
            <CheckCircle2 className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              待办事项
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
              管理你的日常任务
            </p>
          </div>
        </div>

        {/* 主题切换按钮 */}
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2.5 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-dark-800 transition-colors"
          aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
        >
          {isDark ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>
      </div>
    </header>
  )
}
