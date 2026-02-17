import { useState } from 'react'
import { useExpense } from '../context/ExpenseContext'
import { calculateMonthTotal, formatCurrency } from '../utils/calculations'

const BudgetCard = () => {
  const { budget, setBudget, expenses } = useExpense()
  const [isEditing, setIsEditing] = useState(false)
  const [newBudget, setNewBudget] = useState(budget)

  const monthTotal = calculateMonthTotal(expenses)
  const remaining = budget - monthTotal
  const percentage = budget > 0 ? (monthTotal / budget) * 100 : 0

  const getProgressColor = () => {
    if (percentage >= 100) return 'bg-red-500'
    if (percentage >= 80) return 'bg-warning'
    return 'bg-success'
  }

  const getProgressText = () => {
    if (percentage >= 100) return 'Budget Exceeded!'
    if (percentage >= 80) return 'Warning: Approaching limit!'
    return 'On Track'
  }

  const handleSaveBudget = () => {
    if (newBudget > 0) {
      setBudget(newBudget)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setNewBudget(budget)
    setIsEditing(false)
  }

  return (
    <div className="bg-white dark:bg-dark rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          🎯 Monthly Budget
        </h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="text-primary hover:text-indigo-700 text-sm font-medium"
          >
            Edit
          </button>
        )}
      </div>

      {/* Budget Input */}
      {isEditing ? (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Set Monthly Budget (₹)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white"
              placeholder="Enter budget"
              min="0"
            />
            <button
              onClick={handleSaveBudget}
              className="px-4 py-2 bg-success text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="mb-4">
          <p className="text-3xl font-bold text-gray-800 dark:text-white">
            {formatCurrency(budget)}
          </p>
        </div>
      )}

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-600 dark:text-gray-400">
            Spent: {formatCurrency(monthTotal)}
          </span>
          <span className="text-gray-600 dark:text-gray-400">
            {percentage.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${getProgressColor()}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Spent</p>
          <p className="text-lg font-semibold text-danger">
            {formatCurrency(monthTotal)}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Remaining</p>
          <p className={`text-lg font-semibold ${remaining < 0 ? 'text-red-500' : 'text-success'}`}>
            {formatCurrency(remaining)}
          </p>
        </div>
      </div>

      {/* Warning Message */}
      {percentage >= 80 && (
        <div className={`mt-4 p-3 rounded-lg text-sm font-medium ${
          percentage >= 100 
            ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
            : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
        }`}>
          ⚠️ {getProgressText()}
        </div>
      )}
    </div>
  )
}

export default BudgetCard

