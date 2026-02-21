import { Task, Category } from '@/types'

/**
 * 导出数据为 JSON 文件
 * @param data 要导出的数据
 * @param filename 文件名
 */
export function exportToFile(data: unknown, filename: string): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * 导出任务数据
 * @param tasks 任务列表
 */
export function exportTasks(tasks: Task[]): void {
  const timestamp = new Date().toISOString().split('T')[0]
  exportToFile(tasks, `todo-tasks-${timestamp}.json`)
}

/**
 * 导出分类数据
 * @param categories 分类列表
 */
export function exportCategories(categories: Category[]): void {
  const timestamp = new Date().toISOString().split('T')[0]
  exportToFile(categories, `todo-categories-${timestamp}.json`)
}

/**
 * 导出完整数据
 */
export function exportAllData(tasks: Task[], categories: Category[]): void {
  const timestamp = new Date().toISOString().split('T')[0]
  exportToFile(
    {
      version: '1.0',
      exportDate: new Date().toISOString(),
      tasks,
      categories,
    },
    `todo-backup-${timestamp}.json`
  )
}

/**
 * 从文件导入数据
 * @param file 文件对象
 * @returns 解析后的数据
 */
export async function importFromFile<T>(file: File): Promise<T | null> {
  try {
    const text = await file.text()
    return JSON.parse(text) as T
  } catch (error) {
    console.error('Error importing file:', error)
    return null
  }
}
