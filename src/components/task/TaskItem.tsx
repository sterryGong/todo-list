import { Task } from '@/types'
import { useCategories, useTaskActions } from '@/store'
import { PRIORITIES } from '@/constants/priorities'
import { formatDate, getDueDateStatus } from '@/utils'
import { motion } from 'framer-motion'
import { Check, Trash2, Calendar, Flag } from 'lucide-react'
import { useState } from 'react'

interface TaskItemProps {
  task: Task
}

/**
 * 任务项组件
 * 显示单个任务的卡片式展示
 */
export default function TaskItem({ task }: TaskItemProps) {
  const categories = useCategories()
  const { toggleTask, deleteTask } = useTaskActions()
  const [isDeleting, setIsDeleting] = useState(false)

  const category = categories.find((c) => c.id === task.categoryId)
  const priority = PRIORITIES[task.priority]
  const dueDateStatus = task.dueDate ? getDueDateStatus(task.dueDate) : null

  const handleToggle = () => {
    toggleTask(task.id)
  }

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(() => deleteTask(task.id), 200)
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`group relative overflow-hidden rounded-xl border transition-all duration-200 ${
        task.completed
          ? 'border-gray-200 bg-gray-50 dark:border-dark-700 dark:bg-dark-800/50'
          : 'border-gray-200 bg-white shadow-sm hover:shadow-md dark:border-dark-700 dark:bg-dark-800'
      } ${isDeleting ? 'opacity-0 scale-95' : ''}`}
    >
      <div className="flex items-start gap-4 p-4">
        {/* 复选框 */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleToggle}
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-200 ${
            task.completed
              ? 'border-success-500 bg-success-500 text-white'
              : 'border-gray-300 hover:border-success-400 dark:border-dark-600'
          }`}
          aria-label={task.completed ? '标记为未完成' : '标记为完成'}
        >
          {task.completed && <Check className="h-4 w-4" />}
        </motion.button>

        {/* 任务内容 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3
                className={`font-medium transition-all duration-200 ${
                  task.completed
                    ? 'text-gray-400 line-through dark:text-gray-500'
                    : 'text-gray-900 dark:text-gray-100'
                }`}
              >
                {task.title}
              </h3>
              {task.description && (
                <p
                  className={`mt-1 text-sm transition-all duration-200 ${
                    task.completed
                      ? 'text-gray-400 dark:text-gray-500'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {task.description}
                </p>
              )}
            </div>

            {/* 删除按钮 */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleDelete}
              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-gray-400 hover:text-danger-500 hover:bg-danger-50 dark:hover:bg-danger-900/20 transition-all"
              aria-label="删除任务"
            >
              <Trash2 className="h-4 w-4" />
            </motion.button>
          </div>

          {/* 元数据标签 */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {/* 分类标签 */}
            {category && category.id !== 'all' && (
              <span
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium text-white"
                style={{ backgroundColor: category.color }}
              >
                {category.name}
              </span>
            )}

            {/* 优先级标签 */}
            {task.priority !== 'none' && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-gray-300">
                <Flag className="h-3 w-3" />
                {priority.label}
              </span>
            )}

            {/* 截止日期 */}
            {task.dueDate && (
              <span
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${
                  dueDateStatus === 'overdue'
                    ? 'bg-danger-100 text-danger-700 dark:bg-danger-900/30 dark:text-danger-300'
                    : dueDateStatus === 'soon'
                      ? 'bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-300'
                      : 'bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-gray-300'
                }`}
              >
                <Calendar className="h-3 w-3" />
                {formatDate(task.dueDate, 'short')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 完成状态指示条 */}
      {task.completed && (
        <motion.div
          layout
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          className="absolute bottom-0 left-0 h-0.5 bg-success-500"
        />
      )}
    </motion.div>
  )
}
