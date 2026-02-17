import { useState } from 'react'
import { getCategoryInfo, formatCurrency } from '../utils/calculations'

const ExpenseItem = ({ expense, onEdit, onDelete }) => {
  const [showConfirm, setShowConfirm] = useState(false)
  const categoryInfo = getCategoryInfo(expense.category)

  const handleDelete = () => {
    if (showConfirm) {
      onDelete(expense.id)
      setShowConfirm(false)
    } else {
      setShowConfirm(true)
      // Auto-hide confirm after 3 seconds
      setTimeout(() => setShowConfirm(false), 3000)
    }
  }

  return (
    <div className="bg-white dark:bg-dark rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center justify-between">
        {/* Left side - Category icon and info */}
        <div className="flex items-center space-x-4">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
            style={{ backgroundColor: `${categoryInfo.color}20` }}
          >
            {categoryInfo.icon}
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-white">
              {expense.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {expense.category} • {expense.paymentMethod}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {new Date(expense.date).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>

        {/* Right side - Amount and actions */}
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-lg font-bold text-danger">
              -{formatCurrency(expense.amount)}
            </p>
            {expense.notes && (
              <p className="text-xs text-gray-400 dark:text-gray-500 max-w-32 truncate">
                {expense.notes}
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => onEdit(expense)}
              className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors duration-200"
              title="Edit"
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                showConfirm 
                  ? 'text-white bg-red-500 hover:bg-red-600' 
                  : 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900'
              }`}
              title={showConfirm ? 'Click again to confirm' : 'Delete'}
            >
              {showConfirm ? '✓' : '🗑️'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExpenseItem

