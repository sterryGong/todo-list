/**
 * Todo 存储服务
 * 提供任务数据的持久化操作
 */

import { Task, Category } from '@/types'
import { STORAGE_KEYS } from '@/constants/defaults'
import { getStorage, setStorage, removeStorage } from '@/utils/storage'

/**
 * 任务存储服务
 */
export const TaskStorage = {
  /**
   * 获取所有任务
   */
  getAll(): Task[] {
    return getStorage<Task[]>(STORAGE_KEYS.TASKS, [])
  },

  /**
   * 保存所有任务
   */
  saveAll(tasks: Task[]): void {
    setStorage(STORAGE_KEYS.TASKS, tasks)
  },

  /**
   * 获取单个任务
   */
  getById(id: string): Task | null {
    const tasks = this.getAll()
    return tasks.find((t) => t.id === id) || null
  },

  /**
   * 添加任务
   */
  add(task: Task): void {
    const tasks = this.getAll()
    tasks.push(task)
    this.saveAll(tasks)
  },

  /**
   * 更新任务
   */
  update(id: string, updates: Partial<Task>): boolean {
    const tasks = this.getAll()
    const index = tasks.findIndex((t) => t.id === id)
    if (index === -1) return false

    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    this.saveAll(tasks)
    return true
  },

  /**
   * 删除任务
   */
  delete(id: string): boolean {
    const tasks = this.getAll()
    const filtered = tasks.filter((t) => t.id !== id)
    if (filtered.length === tasks.length) return false

    this.saveAll(filtered)
    return true
  },

  /**
   * 切换任务完成状态
   */
  toggle(id: string): boolean {
    const tasks = this.getAll()
    const task = tasks.find((t) => t.id === id)
    if (!task) return false

    task.completed = !task.completed
    task.updatedAt = new Date().toISOString()
    this.saveAll(tasks)
    return true
  },

  /**
   * 批量删除已完成的任务
   */
  deleteCompleted(): number {
    const tasks = this.getAll()
    const active = tasks.filter((t) => !t.completed)
    const deletedCount = tasks.length - active.length

    if (deletedCount > 0) {
      this.saveAll(active)
    }
    return deletedCount
  },

  /**
   * 按分类获取任务
   */
  getByCategory(categoryId: string): Task[] {
    const tasks = this.getAll()
    if (categoryId === 'all') return tasks
    return tasks.filter((t) => t.categoryId === categoryId)
  },

  /**
   * 获取已完成的任务
   */
  getCompleted(): Task[] {
    const tasks = this.getAll()
    return tasks.filter((t) => t.completed)
  },

  /**
   * 获取未完成的任务
   */
  getActive(): Task[] {
    const tasks = this.getAll()
    return tasks.filter((t) => !t.completed)
  },

  /**
   * 搜索任务
   */
  search(keyword: string): Task[] {
    const tasks = this.getAll()
    const lowerKeyword = keyword.toLowerCase()

    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(lowerKeyword) ||
        t.description?.toLowerCase().includes(lowerKeyword)
    )
  },

  /**
   * 清空所有任务
   */
  clear(): void {
    this.saveAll([])
  },

  /**
   * 获取任务统计
   */
  getStats(): {
    total: number
    completed: number
    active: number
    completionRate: number
  } {
    const tasks = this.getAll()
    const total = tasks.length
    const completed = tasks.filter((t) => t.completed).length
    const active = total - completed
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    return { total, completed, active, completionRate }
  },
}

/**
 * 分类存储服务
 */
export const CategoryStorage = {
  /**
   * 获取所有分类
   */
  getAll(): Category[] {
    return getStorage<Category[]>(STORAGE_KEYS.CATEGORIES, [])
  },

  /**
   * 保存所有分类
   */
  saveAll(categories: Category[]): void {
    setStorage(STORAGE_KEYS.CATEGORIES, categories)
  },

  /**
   * 获取单个分类
   */
  getById(id: string): Category | null {
    const categories = this.getAll()
    return categories.find((c) => c.id === id) || null
  },

  /**
   * 添加分类
   */
  add(category: Category): void {
    const categories = this.getAll()
    categories.push(category)
    this.saveAll(categories)
  },

  /**
   * 更新分类
   */
  update(id: string, updates: Partial<Category>): boolean {
    const categories = this.getAll()
    const index = categories.findIndex((c) => c.id === id)
    if (index === -1) return false

    categories[index] = { ...categories[index], ...updates }
    this.saveAll(categories)
    return true
  },

  /**
   * 删除分类
   */
  delete(id: string): boolean {
    const categories = this.getAll()
    const filtered = categories.filter((c) => c.id !== id)
    if (filtered.length === categories.length) return false

    this.saveAll(filtered)
    return true
  },
}

/**
 * 应用设置存储服务
 */
export const SettingsStorage = {
  /**
   * 获取设置
   */
  get<T>(key: string, defaultValue: T): T {
    return getStorage(`todo-setting-${key}`, defaultValue)
  },

  /**
   * 保存设置
   */
  set<T>(key: string, value: T): void {
    setStorage(`todo-setting-${key}`, value)
  },

  /**
   * 删除设置
   */
  remove(key: string): void {
    removeStorage(`todo-setting-${key}`)
  },
}

/**
 * 数据备份服务
 */
export const BackupService = {
  /**
   * 导出所有数据
   */
  exportAll(): string {
    const tasks = TaskStorage.getAll()
    const categories = CategoryStorage.getAll()

    return JSON.stringify(
      {
        version: '1.0',
        exportDate: new Date().toISOString(),
        data: {
          tasks,
          categories,
        },
      },
      null,
      2
    )
  },

  /**
   * 导入数据
   */
  importAll(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString)

      // 验证数据格式
      if (!parsed.data || !Array.isArray(parsed.data.tasks)) {
        throw new Error('Invalid data format')
      }

      // 导入任务
      if (parsed.data.tasks) {
        TaskStorage.saveAll(parsed.data.tasks)
      }

      // 导入分类
      if (parsed.data.categories) {
        CategoryStorage.saveAll(parsed.data.categories)
      }

      return true
    } catch (error) {
      console.error('Import failed:', error)
      return false
    }
  },

  /**
   * 清除所有数据
   */
  clearAll(): void {
    TaskStorage.clear()
    CategoryStorage.saveAll([])
  },
}
