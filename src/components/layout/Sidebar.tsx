import { useCategories, useStats, useFilters, useFilterActions, useTaskActions } from '@/store'
import { motion } from 'framer-motion'
import { Folder, FolderOpen, Trash2 } from 'lucide-react'

/**
 * 侧边栏组件
 * 显示分类和筛选选项
 */
export function Sidebar() {
  const categories = useCategories()
  const stats = useStats()
  const { filters } = useFilters()
  const { setFilters } = useFilterActions()
  const { deleteCompletedTasks } = useTaskActions()

  const handleCategoryClick = (categoryId: string | null) => {
    setFilters({ category: categoryId })
  }

  const handleStatusClick = (status: 'all' | 'active' | 'completed') => {
    setFilters({ status })
  }

  return (
    <aside className="w-full md:w-64 shrink-0 border-r border-gray-200 bg-gray-50 dark:border-dark-700 dark:bg-dark-800/50">
      <nav className="space-y-6 p-4">
        {/* 任务状态筛选 */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            任务状态
          </h3>
          <ul className="space-y-1">
            <SidebarItem
              icon={<FolderOpen className="h-4 w-4" />}
              label="全部任务"
              count={stats.total}
              isActive={filters.status === 'all'}
              onClick={() => handleStatusClick('all')}
            />
            <SidebarItem
              icon={<Folder className="h-4 w-4" />}
              label="进行中"
              count={stats.active}
              isActive={filters.status === 'active'}
              onClick={() => handleStatusClick('active')}
            />
            <SidebarItem
              icon={<CheckIcon className="h-4 w-4" />}
              label="已完成"
              count={stats.completed}
              isActive={filters.status === 'completed'}
              onClick={() => handleStatusClick('completed')}
            />
          </ul>
        </div>

        {/* 分类筛选 */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            分类
          </h3>
          <ul className="space-y-1">
            {categories.map((category) => (
              <SidebarItem
                key={category.id}
                label={category.name}
                color={category.color}
                isActive={filters.category === category.id}
                onClick={() => handleCategoryClick(category.id)}
              />
            ))}
          </ul>
        </div>

        {/* 操作 */}
        {stats.completed > 0 && (
          <button
            onClick={deleteCompletedTasks}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-red-50 hover:text-red-600 dark:text-gray-400 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
            清除已完成任务
          </button>
        )}
      </nav>
    </aside>
  )
}

interface SidebarItemProps {
  label: string
  count?: number
  icon?: React.ReactNode
  color?: string
  isActive: boolean
  onClick: () => void
}

function SidebarItem({
  label,
  count,
  icon,
  color,
  isActive,
  onClick,
}: SidebarItemProps) {
  return (
    <li>
      <motion.button
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
          isActive
            ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-dark-700'
        }`}
      >
        {icon || (
          <div
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: color || '#6b7280' }}
          />
        )}
        <span className="flex-1 text-left">{label}</span>
        {typeof count === 'number' && (
          <span
            className={`text-xs font-medium ${
              isActive
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            {count}
          </span>
        )}
      </motion.button>
    </li>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  )
}
