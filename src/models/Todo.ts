/**
 * Todo 模型
 * 提供任务相关的工厂方法和工具函数
 */

import { Task, Priority } from '@/types'
import { generateId } from '@/utils'

/**
 * 创建新任务
 */
export function createTask(data: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>> = {}): Task {
  const now = new Date().toISOString()

  return {
    id: generateId(),
    title: data.title || '',
    description: data.description,
    completed: data.completed ?? false,
    priority: data.priority || 'none',
    categoryId: data.categoryId || 'all',
    dueDate: data.dueDate,
    createdAt: now,
    updatedAt: now,
    order: data.order ?? 0,
  }
}

/**
 * 克隆任务
 */
export function cloneTask(task: Task): Task {
  return {
    ...task,
    id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

/**
 * 任务验证
 */
export function validateTask(task: Partial<Task>): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  // 验证标题
  if (!task.title || task.title.trim().length === 0) {
    errors.push('任务标题不能为空')
  } else if (task.title.length > 100) {
    errors.push('任务标题不能超过100个字符')
  }

  // 验证描述
  if (task.description && task.description.length > 500) {
    errors.push('任务描述不能超过500个字符')
  }

  // 验证优先级
  if (task.priority && !['none', 'low', 'medium', 'high'].includes(task.priority)) {
    errors.push('无效的优先级')
  }

  // 验证截止日期
  if (task.dueDate) {
    const date = new Date(task.dueDate)
    if (isNaN(date.getTime())) {
      errors.push('无效的截止日期')
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * 检查任务是否逾期
 */
export function isTaskOverdue(task: Task): boolean {
  if (!task.dueDate || task.completed) return false

  const dueDate = new Date(task.dueDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  dueDate.setHours(0, 0, 0, 0)

  return dueDate.getTime() < today.getTime()
}

/**
 * 检查任务是否即将到期（3天内）
 */
export function isTaskDueSoon(task: Task): boolean {
  if (!task.dueDate || task.completed) return false

  const dueDate = new Date(task.dueDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  dueDate.setHours(0, 0, 0, 0)

  const diffMs = dueDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  return diffDays >= 0 && diffDays <= 3
}

/**
 * 获取任务状态
 */
export function getTaskStatus(task: Task): 'overdue' | 'dueSoon' | 'completed' | 'normal' {
  if (task.completed) return 'completed'
  if (isTaskOverdue(task)) return 'overdue'
  if (isTaskDueSoon(task)) return 'dueSoon'
  return 'normal'
}

/**
 * 任务排序
 */
export function sortTasks(
  tasks: Task[],
  sortBy: 'dueDate' | 'priority' | 'created' | 'custom',
  order: 'asc' | 'desc'
): Task[] {
  const sorted = [...tasks]

  sorted.sort((a, b) => {
    switch (sortBy) {
      case 'dueDate': {
        // 没有截止日期的排在最后
        if (!a.dueDate && !b.dueDate) return 0
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      }
      case 'priority': {
        const priorityWeight: Record<Priority, number> = {
          none: 0,
          low: 1,
          medium: 2,
          high: 3,
        }
        return priorityWeight[b.priority] - priorityWeight[a.priority]
      }
      case 'created': {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
      case 'custom':
      default: {
        return a.order - b.order
      }
    }
  })

  return order === 'desc' ? sorted.reverse() : sorted
}

/**
 * 过滤任务
 */
export function filterTasks(
  tasks: Task[],
  filters: {
    search?: string
    category?: string | null
    priority?: Priority | null
    status?: 'all' | 'active' | 'completed'
  }
): Task[] {
  return tasks.filter((task) => {
    // 搜索过滤
    if (filters.search) {
      const keyword = filters.search.toLowerCase()
      const matchTitle = task.title.toLowerCase().includes(keyword)
      const matchDesc = task.description?.toLowerCase().includes(keyword)
      if (!matchTitle && !matchDesc) return false
    }

    // 分类过滤
    if (filters.category && filters.category !== 'all') {
      if (task.categoryId !== filters.category) return false
    }

    // 优先级过滤
    if (filters.priority && filters.priority !== 'none') {
      if (task.priority !== filters.priority) return false
    }

    // 状态过滤
    if (filters.status === 'active' && task.completed) return false
    if (filters.status === 'completed' && !task.completed) return false

    return true
  })
}

/**
 * 任务文本搜索高亮
 */
export function highlightMatch(text: string, keyword: string): {
  parts: Array<{ text: string; highlight: boolean }>
} {
  if (!keyword) {
    return { parts: [{ text, highlight: false }] }
  }

  const regex = new RegExp(`(${keyword})`, 'gi')
  const parts = text.split(regex).map((part) => ({
    text: part,
    highlight: part.toLowerCase() === keyword.toLowerCase(),
  }))

  return { parts }
}
