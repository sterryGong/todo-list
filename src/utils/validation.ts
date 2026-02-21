/**
 * 验证工具函数
 */

/**
 * 验证任务标题
 * @param title 任务标题
 * @returns 是否有效
 */
export function validateTaskTitle(title: string): boolean {
  return title.trim().length > 0 && title.trim().length <= 100
}

/**
 * 验证分类名称
 * @param name 分类名称
 * @returns 是否有效
 */
export function validateCategoryName(name: string): boolean {
  return name.trim().length > 0 && name.trim().length <= 30
}

/**
 * 验证日期格式
 * @param dateString 日期字符串
 * @returns 是否有效
 */
export function validateDate(dateString: string): boolean {
  if (!dateString) return true
  const date = new Date(dateString)
  return !isNaN(date.getTime())
}

/**
 * 验证颜色值
 * @param color 颜色值
 * @returns 是否有效
 */
export function validateColor(color: string): boolean {
  return /^#[0-9A-F]{6}$/i.test(color)
}
