/**
 * Category 模型
 * 提供分类相关的工厂方法和工具函数
 */

import { Category } from '@/types'
import { generateId } from '@/utils'

/**
 * 预设分类颜色
 */
export const CATEGORY_COLORS = [
  '#3b82f6', // 蓝色
  '#10b981', // 绿色
  '#f59e0b', // 黄色
  '#ef4444', // 红色
  '#8b5cf6', // 紫色
  '#ec4899', // 粉色
  '#6366f1', // 靛蓝
  '#06b6d4', // 青色
  '#f97316', // 橙色
  '#6b7280', // 灰色
]

/**
 * 默认分类
 */
export const DEFAULT_CATEGORIES: Omit<Category, 'createdAt'>[] = [
  { id: 'all', name: '全部', color: '#6b7280' },
  { id: 'work', name: '工作', color: '#3b82f6' },
  { id: 'personal', name: '个人', color: '#10b981' },
  { id: 'study', name: '学习', color: '#f59e0b' },
]

/**
 * 创建新分类
 */
export function createCategory(
  data: Partial<Omit<Category, 'createdAt'>> = {}
): Category {
  const now = new Date().toISOString()

  return {
    id: data.id || generateId(),
    name: data.name || '新分类',
    color: data.color || getRandomCategoryColor(),
    icon: data.icon,
    createdAt: now,
  }
}

/**
 * 获取随机分类颜色
 */
export function getRandomCategoryColor(): string {
  return CATEGORY_COLORS[Math.floor(Math.random() * CATEGORY_COLORS.length)]
}

/**
 * 获取未使用的颜色
 */
export function getAvailableCategoryColor(usedColors: string[]): string {
  const available = CATEGORY_COLORS.filter((c) => !usedColors.includes(c))
  return available.length > 0
    ? available[Math.floor(Math.random() * available.length)]
    : CATEGORY_COLORS[0]
}

/**
 * 验证分类
 */
export function validateCategory(category: Partial<Category>): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  // 验证名称
  if (!category.name || category.name.trim().length === 0) {
    errors.push('分类名称不能为空')
  } else if (category.name.length > 30) {
    errors.push('分类名称不能超过30个字符')
  }

  // 验证颜色
  if (category.color && !/^#[0-9A-F]{6}$/i.test(category.color)) {
    errors.push('无效的颜色值')
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

/**
 * 判断是否为默认分类
 */
export function isDefaultCategory(categoryId: string): boolean {
  return DEFAULT_CATEGORIES.some((c) => c.id === categoryId)
}

/**
 * 判断颜色是否为深色（用于自动选择文字颜色）
 */
export function isDarkColor(hexColor: string): boolean {
  const hex = hexColor.replace('#', '')
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)
  const b = parseInt(hex.substr(4, 2), 16)

  // 计算亮度
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness < 128
}

/**
 * 获取对比色（白色或黑色）
 */
export function getContrastColor(hexColor: string): string {
  return isDarkColor(hexColor) ? '#ffffff' : '#000000'
}
