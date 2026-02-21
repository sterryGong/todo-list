import { useState } from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { Main } from './Main'
import { TaskForm } from '../task/TaskForm'
import { FloatingActionButton } from '../common/FloatingActionButton'
import { useFilteredTasks, useFilters } from '@/store'
import TaskList from '../task/TaskList'
import { X } from 'lucide-react'

/**
 * 应用布局组件
 * 包含头部、侧边栏和主内容区域
 */
export default function Layout() {
  const filteredTasks = useFilteredTasks()
  const { filters } = useFilters()
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const getTitle = () => {
    if (filters.status === 'completed') return '已完成任务'
    if (filters.status === 'active') return '进行中'
    if (filters.category && filters.category !== 'all') {
      return '分类任务'
    }
    return '全部任务'
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Header onMenuClick={() => setIsSidebarOpen(true)} />

      <div className="flex flex-1 overflow-hidden">
        {/* 桌面端侧边栏 */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* 移动端侧边栏遮罩 */}
        {isSidebarOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />
            {/* 移动端侧边栏 */}
            <div className="fixed inset-y-0 left-0 z-50 w-64 md:hidden">
              <div className="absolute top-4 right-4 md:hidden">
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-2 rounded-lg bg-white dark:bg-dark-800 shadow-lg"
                  aria-label="关闭侧边栏"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <Sidebar />
            </div>
          </>
        )}

        <Main>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {getTitle()}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {filteredTasks.length} 个任务
            </p>
          </div>

          <TaskList />
        </Main>
      </div>

      {/* 浮动添加按钮 */}
      <FloatingActionButton onClick={() => setIsTaskFormOpen(true)} />

      {/* 任务表单弹窗 */}
      <TaskForm isOpen={isTaskFormOpen} onClose={() => setIsTaskFormOpen(false)} />
    </div>
  )
}
