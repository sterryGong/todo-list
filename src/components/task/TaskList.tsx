import { useFilteredTasks } from '@/store'
import TaskItem from './TaskItem'
import EmptyState from '../common/EmptyState'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * 任务列表组件
 * 显示所有筛选后的任务
 */
export default function TaskList() {
  const filteredTasks = useFilteredTasks()

  if (filteredTasks.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {filteredTasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
          >
            <TaskItem task={task} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
