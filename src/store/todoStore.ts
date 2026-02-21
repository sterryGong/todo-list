/**
 * Todo Store
 * 使用 Zustand 管理任务和分类的全局状态
 */

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { Task, Category, TaskFilters } from '@/types'
import { createTask, createCategory, isDefaultCategory } from '@/models'
import { DEFAULT_CATEGORIES, DEFAULT_FILTERS } from '@/constants/defaults'

/**
 * Todo Store 接口
 */
interface TodoStore {
  // 状态
  tasks: Task[]
  categories: Category[]
  filters: TaskFilters
  searchQuery: string
  sortBy: 'dueDate' | 'priority' | 'created' | 'custom'
  sortOrder: 'asc' | 'desc'
  _version: number  // 用于触发重新渲染的版本号

  // 任务操作
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'order'>) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void
  deleteCompletedTasks: () => void
  clearAllTasks: () => void

  // 批量操作
  bulkDeleteTasks: (ids: string[]) => void
  bulkToggleTasks: (ids: string[], completed: boolean) => void
  bulkUpdateCategory: (taskIds: string[], categoryId: string) => void

  // 分类操作
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => void
  updateCategory: (id: string, updates: Partial<Category>) => void
  deleteCategory: (id: string) => void

  // 筛选操作
  setFilters: (filters: Partial<TaskFilters>) => void
  resetFilters: () => void
  setSearchQuery: (query: string) => void

  // 排序操作
  setSortBy: (sortBy: 'dueDate' | 'priority' | 'created' | 'custom') => void
  setSortOrder: (order: 'asc' | 'desc') => void

  // 工具方法
  getTaskById: (id: string) => Task | undefined
  getTasksByCategory: (categoryId: string) => Task[]
  getCategoryById: (id: string) => Category | undefined
  getOverdueTasks: () => Task[]
  getDueSoonTasks: () => Task[]
}

/**
 * 创建 Todo Store
 */
export const useTodoStore = create<TodoStore>()(
  persist(
      (set, get) => ({
        // ========== 初始状态 ==========
        tasks: [],
        categories: DEFAULT_CATEGORIES as Category[],
        filters: DEFAULT_FILTERS,
        searchQuery: '',
        sortBy: 'created',
        sortOrder: 'desc',
        _version: 0,

        // ========== 任务操作 ==========

        /**
         * 添加任务
         */
        addTask: (taskData) => {
          const { tasks } = get()
          const maxOrder = Math.max(0, ...tasks.map((t) => t.order))
          const newTask = createTask({
            ...taskData,
            order: maxOrder + 1,
          })
          set({ tasks: [...tasks, newTask], _version: (get()._version || 0) + 1 })
        },

        /**
         * 更新任务
         */
        updateTask: (id, updates) => {
          const { tasks } = get()
          set({
            tasks: tasks.map((task) =>
              task.id === id
                ? { ...task, ...updates, updatedAt: new Date().toISOString() }
                : task
            ),
            _version: (get()._version || 0) + 1,
          })
        },

        /**
         * 删除任务
         */
        deleteTask: (id) => {
          const { tasks } = get()
          set({ tasks: tasks.filter((task) => task.id !== id), _version: (get()._version || 0) + 1 })
        },

        /**
         * 切换任务完成状态
         */
        toggleTask: (id) => {
          const { tasks } = get()
          set({
            tasks: tasks.map((task) =>
              task.id === id
                ? {
                    ...task,
                    completed: !task.completed,
                    updatedAt: new Date().toISOString(),
                  }
                : task
            ),
            _version: (get()._version || 0) + 1,
          })
        },

        /**
         * 删除已完成的任务
         */
        deleteCompletedTasks: () => {
          const { tasks } = get()
          set({ tasks: tasks.filter((task) => !task.completed), _version: (get()._version || 0) + 1 })
        },

        /**
         * 清空所有任务
         */
        clearAllTasks: () => {
          set({ tasks: [], _version: (get()._version || 0) + 1 })
        },

        // ========== 批量操作 ==========

        /**
         * 批量删除任务
         */
        bulkDeleteTasks: (ids) => {
          const { tasks } = get()
          set({ tasks: tasks.filter((task) => !ids.includes(task.id)), _version: (get()._version || 0) + 1 })
        },

        /**
         * 批量切换任务状态
         */
        bulkToggleTasks: (ids, completed) => {
          const { tasks } = get()
          set({
            tasks: tasks.map((task) =>
              ids.includes(task.id)
                ? { ...task, completed, updatedAt: new Date().toISOString() }
                : task
            ),
            _version: (get()._version || 0) + 1,
          })
        },

        /**
         * 批量更新任务分类
         */
        bulkUpdateCategory: (taskIds, categoryId) => {
          const { tasks } = get()
          set({
            tasks: tasks.map((task) =>
              taskIds.includes(task.id)
                ? { ...task, categoryId, updatedAt: new Date().toISOString() }
                : task
            ),
            _version: (get()._version || 0) + 1,
          })
        },

        // ========== 分类操作 ==========

        /**
         * 添加分类
         */
        addCategory: (categoryData) => {
          const { categories } = get()
          const newCategory = createCategory(categoryData)
          set({ categories: [...categories, newCategory] })
        },

        /**
         * 更新分类
         */
        updateCategory: (id, updates) => {
          const { categories } = get()
          set({
            categories: categories.map((cat) =>
              cat.id === id ? { ...cat, ...updates } : cat
            ),
          })
        },

        /**
         * 删除分类
         */
        deleteCategory: (id) => {
          // 不允许删除默认分类
          if (isDefaultCategory(id)) return

          const { categories, tasks } = get()
          set({
            categories: categories.filter((cat) => cat.id !== id),
            // 将该分类下的任务移到 "全部" 分类
            tasks: tasks.map((task) =>
              task.categoryId === id ? { ...task, categoryId: 'all', updatedAt: new Date().toISOString() } : task
            ),
            _version: (get()._version || 0) + 1,
          })
        },

        // ========== 筛选操作 ==========

        /**
         * 设置筛选器
         */
        setFilters: (newFilters) => {
          set({ filters: { ...get().filters, ...newFilters }, _version: (get()._version || 0) + 1 })
        },

        /**
         * 重置筛选器
         */
        resetFilters: () => {
          set({ filters: DEFAULT_FILTERS, searchQuery: '', _version: (get()._version || 0) + 1 })
        },

        /**
         * 设置搜索关键词
         */
        setSearchQuery: (query) => {
          set({ searchQuery: query, _version: (get()._version || 0) + 1 })
        },

        // ========== 排序操作 ==========

        /**
         * 设置排序方式
         */
        setSortBy: (sortBy) => {
          set({ sortBy, _version: (get()._version || 0) + 1 })
        },

        /**
         * 设置排序顺序
         */
        setSortOrder: (order) => {
          set({ sortOrder: order, _version: (get()._version || 0) + 1 })
        },

        // ========== 工具方法 ==========

        /**
         * 根据 ID 获取任务
         */
        getTaskById: (id) => {
          return get().tasks.find((t) => t.id === id)
        },

        /**
         * 根据分类获取任务
         */
        getTasksByCategory: (categoryId) => {
          const { tasks } = get()
          if (categoryId === 'all') return tasks
          return tasks.filter((t) => t.categoryId === categoryId)
        },

        /**
         * 根据 ID 获取分类
         */
        getCategoryById: (id) => {
          return get().categories.find((c) => c.id === id)
        },

        /**
         * 获取逾期任务
         */
        getOverdueTasks: () => {
          const { tasks } = get()
          const now = new Date()
          now.setHours(0, 0, 0, 0)

          return tasks.filter((task) => {
            if (task.completed || !task.dueDate) return false
            const dueDate = new Date(task.dueDate)
            dueDate.setHours(0, 0, 0, 0)
            return dueDate.getTime() < now.getTime()
          })
        },

        /**
         * 获取即将到期的任务（3天内）
         */
        getDueSoonTasks: () => {
          const { tasks } = get()
          const now = new Date()
          now.setHours(0, 0, 0, 0)

          return tasks.filter((task) => {
            if (task.completed || !task.dueDate) return false
            const dueDate = new Date(task.dueDate)
            dueDate.setHours(0, 0, 0, 0)
            const diffMs = dueDate.getTime() - now.getTime()
            const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
            return diffDays >= 0 && diffDays <= 3
          })
        },
      }),
      {
        name: 'todo-storage',
        storage: createJSONStorage(() => localStorage),
      }
    )
  )
