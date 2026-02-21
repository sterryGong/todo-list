import { Plus } from 'lucide-react'

/**
 * 空状态组件
 * 当没有任务时显示
 */
export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 dark:bg-dark-800">
        <Plus className="h-10 w-10 text-gray-400 dark:text-gray-600" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
        还没有任务
      </h3>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-xs">
        创建你的第一个待办事项，开始高效管理你的日常任务
      </p>
    </div>
  )
}
