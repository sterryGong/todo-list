import { useState, useEffect } from 'react'
import { useTaskActions, useCategories } from '@/store'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Priority } from '@/types'
import { PRIORITIES } from '@/constants/priorities'

interface TaskFormProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * 任务创建/编辑表单组件
 */
export function TaskForm({ isOpen, onClose }: TaskFormProps) {
  const { addTask } = useTaskActions()
  const categories = useCategories()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [priority, setPriority] = useState<Priority>('none')
  const [dueDate, setDueDate] = useState('')

  // 重置表单
  useEffect(() => {
    if (isOpen) {
      setTitle('')
      setDescription('')
      setCategoryId('all')
      setPriority('none')
      setDueDate('')
    }
  }, [isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) return

    addTask({
      title: title.trim(),
      description: description.trim() || undefined,
      categoryId,
      priority,
      dueDate: dueDate || undefined,
      completed: false,
    })

    onClose()
  }

  // 获取今天的日期（作为日期输入的最小值）
  const today = new Date().toISOString().split('T')[0]

  // 分类选项
  const categoryOptions = categories.map((cat) => ({
    value: cat.id,
    label: cat.name,
  }))

  // 优先级选项
  const priorityOptions = Object.entries(PRIORITIES).map(([key, value]) => ({
    value: key,
    label: value.label,
  }))

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="创建新任务"
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            取消
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={!title.trim()}>
            创建任务
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 任务标题 */}
        <Input
          label="任务标题"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入任务标题..."
          required
          autoFocus
        />

        {/* 任务描述 */}
        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-700 dark:text-gray-300">
            任务描述
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="添加任务描述（可选）..."
            rows={3}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
          />
        </div>

        {/* 分类和优先级 */}
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="分类"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            options={categoryOptions}
          />

          <Select
            label="优先级"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            options={priorityOptions}
          />
        </div>

        {/* 截止日期 */}
        <Input
          label="截止日期"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          min={today}
        />
      </form>
    </Modal>
  )
}
