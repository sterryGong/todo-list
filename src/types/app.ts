/**
 * 主题类型
 */
export type Theme = 'light' | 'dark' | 'auto'

/**
 * 视图类型
 */
export type ViewMode = 'list' | 'card'

/**
 * 应用设置
 */
export interface AppSettings {
  /** 主题 */
  theme: Theme
  /** 默认视图 */
  defaultView: ViewMode
  /** 排序方式 */
  sortBy: 'dueDate' | 'priority' | 'created' | 'custom'
  /** 排序顺序 */
  sortOrder: 'asc' | 'desc'
  /** 显示已完成任务 */
  showCompleted: boolean
}
