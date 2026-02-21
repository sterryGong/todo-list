/**
 * 优先级类型
 */
export type Priority = 'none' | 'low' | 'medium' | 'high'

/**
 * 任务状态
 */
export type TaskStatus = 'all' | 'active' | 'completed'

/**
 * 任务接口
 */
export interface Task {
  /** 唯一标识 */
  id: string
  /** 任务标题 */
  title: string
  /** 任务描述 */
  description?: string
  /** 完成状态 */
  completed: boolean
  /** 优先级 */
  priority: Priority
  /** 所属分类ID */
  categoryId: string
  /** 截止日期 (ISO 8601) */
  dueDate?: string
  /** 创建时间 */
  createdAt: string
  /** 更新时间 */
  updatedAt: string
  /** 排序权重 */
  order: number
}

/**
 * 任务筛选器
 */
export interface TaskFilters {
  /** 搜索关键词 */
  search: string
  /** 分类ID */
  category: string | null
  /** 优先级 */
  priority: string | null
  /** 任务状态 */
  status: TaskStatus
}

/**
 * 任务排序方式
 */
export type SortBy = 'dueDate' | 'priority' | 'created' | 'custom'

/**
 * 排序顺序
 */
export type SortOrder = 'asc' | 'desc'
