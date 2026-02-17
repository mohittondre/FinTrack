import { useExpense } from '../context/ExpenseContext'
import ExpenseItem from './ExpenseItem'

const ExpenseList = ({ expenses, onEdit, onDelete, showEmpty = true }) => {
  const { deleteExpense } = useExpense()

  // Sort expenses by date (newest first)
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  const handleDelete = (id) => {
    deleteExpense(id)
    if (onDelete) onDelete(id)
  }

  const handleEdit = (expense) => {
    if (onEdit) onEdit(expense)
  }

  if (sortedExpenses.length === 0 && showEmpty) {
    return (
      <div className="bg-white dark:bg-dark rounded-xl shadow-md p-8 text-center">
        <div className="text-6xl mb-4">📭</div>
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
          No Expenses Found
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Start tracking your expenses by adding your first entry!
        </p>
      </div>
    )
  }

  if (sortedExpenses.length === 0 && !showEmpty) {
    return null
  }

  return (
    <div className="space-y-3">
      {sortedExpenses.map(expense => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  )
}

export default ExpenseList

