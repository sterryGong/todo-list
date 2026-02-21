import { AppSettings, Priority, TaskStatus, ViewMode, Category } from '@/types'

/**
 * 默认分类
 */
export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'all',
    name: '全部',
    color: '#6b7280',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'work',
    name: '工作',
    color: '#3b82f6',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'personal',
    name: '个人',
    color: '#10b981',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'study',
    name: '学习',
    color: '#f59e0b',
    createdAt: new Date().toISOString(),
  },
]

/**
 * 默认应用设置
 */
export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  defaultView: 'card' as ViewMode,
  sortBy: 'created',
  sortOrder: 'desc',
  showCompleted: true,
}

/**
 * LocalStorage 键名
 */
export const STORAGE_KEYS = {
  TASKS: 'todo-tasks',
  CATEGORIES: 'todo-categories',
  SETTINGS: 'todo-settings',
} as const

/**
 * 默认筛选器
 */
export const DEFAULT_FILTERS = {
  search: '',
  category: null,
  priority: null,
  status: 'all' as TaskStatus,
}

/**
 * 空任务（用于新建时的初始值）
 */
export const EMPTY_TASK = {
  title: '',
  description: '',
  completed: false,
  priority: 'none' as Priority,
  categoryId: 'all',
  dueDate: '',
}
