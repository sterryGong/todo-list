import { createContext, useMemo, useState, useCallback } from 'react'
import { Task, Category, TaskFilters } from '@/types'
import { DEFAULT_CATEGORIES, DEFAULT_FILTERS, STORAGE_KEYS } from '@/constants/defaults'
import { generateId } from '@/utils'
import { useLocalStorage } from '@/hooks'

interface AppContextValue {
  // 状态
  tasks: Task[]
  categories: Category[]
  filters: TaskFilters
  filteredTasks: Task[]
  stats: {
    total: number
    completed: number
    active: number
    completionRate: number
  }

  // 任务操作
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'order'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void
  deleteCompletedTasks: () => void

  // 分类操作
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => void
  updateCategory: (id: string, updates: Partial<Category>) => void
  deleteCategory: (id: string) => void

  // 筛选操作
  setFilters: (filters: Partial<TaskFilters>) => void
  resetFilters: () => void
}

export const AppContext = createContext<AppContextValue | null>(null)

interface AppProviderProps {
  children: React.ReactNode
}

/**
 * 应用全局状态 Provider
 * 管理任务、分类和筛选状态
 */
export function AppProvider({ children }: AppProviderProps) {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEYS.TASKS, [])
  const [categories, setCategories] = useLocalStorage<Category[]>(
    STORAGE_KEYS.CATEGORIES,
    DEFAULT_CATEGORIES
  )
  const [filters, setFiltersState] = useState<TaskFilters>(DEFAULT_FILTERS)

  // 筛选任务
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // 搜索过滤
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        if (
          !task.title.toLowerCase().includes(searchLower) &&
          !task.description?.toLowerCase().includes(searchLower)
        ) {
          return false
        }
      }

      // 分类过滤
      if (filters.category && filters.category !== 'all' && task.categoryId !== filters.category) {
        return false
      }

      // 优先级过滤
      if (filters.priority && task.priority !== filters.priority) {
        return false
      }

      // 状态过滤
      if (filters.status === 'active' && task.completed) return false
      if (filters.status === 'completed' && !task.completed) return false

      return true
    })
  }, [tasks, filters])

  // 统计数据
  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.completed).length
    const active = total - completed
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    return { total, completed, active, completionRate }
  }, [tasks])

  // 添加任务
  const addTask = useCallback(
    (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'order'>) => {
      const now = new Date().toISOString()
      const maxOrder = Math.max(0, ...tasks.map((t) => t.order))
      const newTask: Task = {
        ...taskData,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
        order: maxOrder + 1,
      }
      setTasks([...tasks, newTask])
    },
    [tasks, setTasks]
  )

  // 更新任务
  const updateTask = useCallback(
    (id: string, updates: Partial<Task>) => {
      setTasks(
        tasks.map((task) =>
          task.id === id
            ? { ...task, ...updates, updatedAt: new Date().toISOString() }
            : task
        )
      )
    },
    [tasks, setTasks]
  )

  // 删除任务
  const deleteTask = useCallback(
    (id: string) => {
      setTasks(tasks.filter((task) => task.id !== id))
    },
    [tasks, setTasks]
  )

  // 切换任务完成状态
  const toggleTask = useCallback(
    (id: string) => {
      setTasks(
        tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                completed: !task.completed,
                updatedAt: new Date().toISOString(),
              }
            : task
        )
      )
    },
    [tasks, setTasks]
  )

  // 删除已完成的任务
  const deleteCompletedTasks = useCallback(() => {
    setTasks(tasks.filter((task) => !task.completed))
  }, [tasks, setTasks])

  // 添加分类
  const addCategory = useCallback(
    (categoryData: Omit<Category, 'id' | 'createdAt'>) => {
      const newCategory: Category = {
        ...categoryData,
        id: generateId(),
        createdAt: new Date().toISOString(),
      }
      setCategories([...categories, newCategory])
    },
    [categories, setCategories]
  )

  // 更新分类
  const updateCategory = useCallback(
    (id: string, updates: Partial<Category>) => {
      setCategories(
        categories.map((cat) => (cat.id === id ? { ...cat, ...updates } : cat))
      )
    },
    [categories, setCategories]
  )

  // 删除分类
  const deleteCategory = useCallback(
    (id: string) => {
      // 不允许删除默认分类
      if (DEFAULT_CATEGORIES.some((c: Category) => c.id === id)) return
      setCategories(categories.filter((cat) => cat.id !== id))
      // 将该分类下的任务移到 "全部" 分类
      setTasks(tasks.map((task) =>
        task.categoryId === id ? { ...task, categoryId: 'all' } : task
      ))
    },
    [categories, setCategories, tasks, setTasks]
  )

  // 设置筛选器
  const setFilters = useCallback((newFilters: Partial<TaskFilters>) => {
    setFiltersState((prev) => ({ ...prev, ...newFilters }))
  }, [])

  // 重置筛选器
  const resetFilters = useCallback(() => {
    setFiltersState(DEFAULT_FILTERS)
  }, [])

  const value: AppContextValue = {
    // 状态
    tasks,
    categories,
    filters,
    filteredTasks,
    stats,

    // 任务操作
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    deleteCompletedTasks,

    // 分类操作
    addCategory,
    updateCategory,
    deleteCategory,

    // 筛选操作
    setFilters,
    resetFilters,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
