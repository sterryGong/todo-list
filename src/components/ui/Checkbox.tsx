import { InputHTMLAttributes, forwardRef } from 'react'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

/**
 * 复选框组件
 * 带有可选的标签
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className = '', label, id, ...props }, ref) => {
    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="inline-flex items-center">
        <input
          ref={ref}
          id={checkboxId}
          type="checkbox"
          className={`w-5 h-5 rounded border-2 border-gray-300 text-primary-500 transition-colors duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-0 dark:border-dark-600 dark:checked:bg-primary-500 ${className}`}
          {...props}
        />
        {label && (
          <label
            htmlFor={checkboxId}
            className="ml-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none"
          >
            {label}
          </label>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
