import { useState } from 'react'
import { useExpense } from '../context/ExpenseContext'
import Filters from '../components/Filters'
import ExpenseList from '../components/ExpenseList'
import ExpenseForm from '../components/ExpenseForm'
import { exportToCSV, calculateTotal, formatCurrency } from '../utils/calculations'

const History = () => {
  const { expenses, getFilteredExpenses } = useExpense()
  const [showForm, setShowForm] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)

  const filteredExpenses = getFilteredExpenses()
  const totalFiltered = calculateTotal(filteredExpenses)

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    setShowForm(true)
  }

  const handleCancel = () => {
    setEditingExpense(null)
    setShowForm(false)
  }

  const handleExport = () => {
    if (filteredExpenses.length > 0) {
      exportToCSV(filteredExpenses)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            📋 Expense History
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            View and manage all your expenses
          </p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            disabled={filteredExpenses.length === 0}
            className="bg-success hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>📥</span>
            <span>Export CSV</span>
          </button>
          
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 flex items-center space-x-2"
          >
            <span>{showForm ? '✕' : '+'}</span>
            <span>{showForm ? 'Close' : 'Add Expense'}</span>
          </button>
        </div>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <ExpenseForm 
          editExpense={editingExpense} 
          onCancel={handleCancel} 
        />
      )}

      {/* Filters */}
      <Filters />

      {/* Summary */}
      <div className="bg-white dark:bg-dark rounded-xl shadow-md p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-gray-600 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-800 dark:text-white">{filteredExpenses.length}</span> 
            {' '}expenses
            {filteredExpenses.length !== expenses.length && (
              <span className="text-sm ml-2">
                (filtered from {expenses.length} total)
              </span>
            )}
          </div>
          <div className="text-gray-800 dark:text-white">
            Total: <span className="font-bold text-xl">{formatCurrency(totalFiltered)}</span>
          </div>
        </div>
      </div>

      {/* Expense List */}
      <ExpenseList 
        expenses={filteredExpenses} 
        onEdit={handleEdit}
      />
    </div>
  )
}

export default History

