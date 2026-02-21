/**
 * Store Hooks
 * 提供便捷的 hooks 来访问 store 中的特定部分
 */

import { useMemo } from 'react'
import { useTodoStore } from './todoStore'
import { useShallow } from 'zustand/react/shallow'

/**
 * 使用筛选后的任务列表
 */
export function useFilteredTasks() {
  const { tasks, filters, searchQuery, sortBy, sortOrder, _version: version } =
    useTodoStore(
      useShallow((state) => ({
        tasks: state.tasks,
        filters: state.filters,
        searchQuery: state.searchQuery,
        sortBy: state.sortBy,
        sortOrder: state.sortOrder,
        _version: state._version,
      }))
    )

  return useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (searchQuery) {
        const keyword = searchQuery.toLowerCase()
        const matchTitle = task.title.toLowerCase().includes(keyword)
        const matchDesc = task.description?.toLowerCase().includes(keyword)
        if (!matchTitle && !matchDesc) return false
      }
      if (filters.category && filters.category !== 'all' && task.categoryId !== filters.category) {
        return false
      }
      if (filters.priority && filters.priority !== 'none' && task.priority !== filters.priority) {
        return false
      }
      if (filters.status === 'active' && task.completed) return false
      if (filters.status === 'completed' && !task.completed) return false
      return true
    })

    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'dueDate': {
          if (!a.dueDate && !b.dueDate) return 0
          if (!a.dueDate) return 1
          if (!b.dueDate) return -1
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        }
        case 'priority': {
          const priorityWeight: Record<string, number> = { none: 0, low: 1, medium: 2, high: 3 }
          return priorityWeight[b.priority || 'none'] - priorityWeight[a.priority || 'none']
        }
        case 'created': {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        }
        default:
          return a.order - b.order
      }
    })

    return sortOrder === 'desc' ? sorted.reverse() : sorted
  }, [tasks, filters, searchQuery, sortBy, sortOrder, version])
}

/**
 * 使用统计数据
 */
export function useStats() {
  const { tasks, _version: version } = useTodoStore(
    useShallow((state) => ({ tasks: state.tasks, _version: state._version }))
  )

  return useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.completed).length
    const active = total - completed
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0
    return { total, completed, active, completionRate }
  }, [tasks, version])
}

/**
 * 使用任务列表
 */
export function useTasks() {
  return useTodoStore((state) => state.tasks)
}

/**
 * 使用分类列表
 */
export function useCategories() {
  return useTodoStore((state) => state.categories)
}

/**
 * 使用筛选器
 */
export function useFilters() {
  return useTodoStore(
    useShallow((state) => ({
      filters: state.filters,
      searchQuery: state.searchQuery,
      sortBy: state.sortBy,
      sortOrder: state.sortOrder,
    }))
  )
}

/**
 * 使用任务操作方法
 */
export function useTaskActions() {
  return useTodoStore(
    useShallow((state) => ({
      addTask: state.addTask,
      updateTask: state.updateTask,
      deleteTask: state.deleteTask,
      toggleTask: state.toggleTask,
      deleteCompletedTasks: state.deleteCompletedTasks,
      clearAllTasks: state.clearAllTasks,
      bulkDeleteTasks: state.bulkDeleteTasks,
      bulkToggleTasks: state.bulkToggleTasks,
      bulkUpdateCategory: state.bulkUpdateCategory,
    }))
  )
}

/**
 * 使用分类操作方法
 */
export function useCategoryActions() {
  return useTodoStore(
    useShallow((state) => ({
      addCategory: state.addCategory,
      updateCategory: state.updateCategory,
      deleteCategory: state.deleteCategory,
    }))
  )
}

/**
 * 使用筛选操作方法
 */
export function useFilterActions() {
  return useTodoStore(
    useShallow((state) => ({
      setFilters: state.setFilters,
      resetFilters: state.resetFilters,
      setSearchQuery: state.setSearchQuery,
      setSortBy: state.setSortBy,
      setSortOrder: state.setSortOrder,
    }))
  )
}

/**
 * 使用工具方法
 */
export function useTaskUtils() {
  return useTodoStore(
    useShallow((state) => ({
      getTaskById: state.getTaskById,
      getTasksByCategory: state.getTasksByCategory,
      getCategoryById: state.getCategoryById,
      getOverdueTasks: state.getOverdueTasks,
      getDueSoonTasks: state.getDueSoonTasks,
    }))
  )
}

export { useTodoStore }
