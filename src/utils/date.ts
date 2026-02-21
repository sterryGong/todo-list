/**
 * 日期处理工具函数
 */

/**
 * 格式化日期为本地字符串
 * @param dateString ISO 8601 日期字符串
 * @param format 格式类型
 * @returns 格式化后的日期字符串
 */
export function formatDate(
  dateString: string,
  format: 'full' | 'short' | 'relative' = 'short'
): string {
  if (!dateString) return ''

  const date = new Date(dateString)
  if (isNaN(date.getTime())) return ''

  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  if (format === 'relative') {
    if (diffDays === 0) return '今天'
    if (diffDays === 1) return '明天'
    if (diffDays === -1) return '昨天'
    if (diffDays > 1 && diffDays <= 7) return `${diffDays}天后`
    if (diffDays < -1 && diffDays >= -7) return `${Math.abs(diffDays)}天前`
  }

  if (format === 'short') {
    return date.toLocaleDateString('zh-CN', {
      month: 'short',
      day: 'numeric',
    })
  }

  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * 检查日期是否逾期
 * @param dateString ISO 8601 日期字符串
 * @returns 是否逾期
 */
export function isOverdue(dateString: string): boolean {
  if (!dateString) return false

  const date = new Date(dateString)
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  date.setHours(0, 0, 0, 0)

  return date.getTime() < now.getTime()
}

/**
 * 检查日期是否即将到期（3天内）
 * @param dateString ISO 8601 日期字符串
 * @returns 是否即将到期
 */
export function isDueSoon(dateString: string): boolean {
  if (!dateString) return false

  const date = new Date(dateString)
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  date.setHours(0, 0, 0, 0)

  const diffMs = date.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  return diffDays >= 0 && diffDays <= 3
}

/**
 * 获取日期状态
 * @param dateString ISO 8601 日期字符串
 * @returns 日期状态
 */
export function getDueDateStatus(dateString: string): 'overdue' | 'soon' | 'normal' | null {
  if (!dateString) return null
  if (isOverdue(dateString)) return 'overdue'
  if (isDueSoon(dateString)) return 'soon'
  return 'normal'
}
