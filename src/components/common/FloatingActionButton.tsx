import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'

interface FloatingActionButtonProps {
  onClick: () => void
  label?: string
}

/**
 * 浮动操作按钮组件
 * 用于快速创建任务等主要操作
 */
export function FloatingActionButton({ onClick, label = '添加任务' }: FloatingActionButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed bottom-6 right-6 z-30 flex items-center gap-2 px-5 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
      aria-label={label}
    >
      <Plus className="h-5 w-5" />
      <span className="font-medium">{label}</span>
    </motion.button>
  )
}
