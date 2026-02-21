import { Priority } from '@/types'

/**
 * 优先级配置
 */
export const PRIORITIES: Record<
  Priority,
  { label: string; value: Priority; color: string; icon: string }
> = {
  none: {
    label: '无',
    value: 'none',
    color: 'bg-gray-400',
    icon: '○',
  },
  low: {
    label: '低',
    value: 'low',
    color: 'bg-blue-400',
    icon: '▽',
  },
  medium: {
    label: '中',
    value: 'medium',
    color: 'bg-yellow-400',
    icon: '◇',
  },
  high: {
    label: '高',
    value: 'high',
    color: 'bg-red-400',
    icon: '△',
  },
}

/**
 * 优先级权重（用于排序）
 */
export const PRIORITY_WEIGHT: Record<Priority, number> = {
  none: 0,
  low: 1,
  medium: 2,
  high: 3,
}
