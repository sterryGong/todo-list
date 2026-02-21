import { ReactNode } from 'react'

interface MainProps {
  children: ReactNode
}

/**
 * 主内容区域组件
 */
export function Main({ children }: MainProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-white dark:bg-dark-900">
      <div className="container mx-auto px-4 py-6 md:px-6 md:py-8">
        {children}
      </div>
    </main>
  )
}
