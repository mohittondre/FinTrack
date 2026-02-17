import { useState } from 'react'
import { useExpense } from '../context/ExpenseContext'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import BudgetCard from '../components/BudgetCard'
import { 
  calculateTodayTotal, 
  calculateMonthTotal, 
  getRecentTransactions,
  formatCurrency,
  calculateTotal
} from '../utils/calculations'

const Dashboard = () => {
  const { expenses } = useExpense()
  const [showForm, setShowForm] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)

  const todayTotal = calculateTodayTotal(expenses)
  const monthTotal = calculateMonthTotal(expenses)
  const totalExpenses = calculateTotal(expenses)
  const recentTransactions = getRecentTransactions(expenses, 5)

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    setShowForm(true)
  }

  const handleCancel = () => {
    setEditingExpense(null)
    setShowForm(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            💰 Dashboard
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Track your daily expenses
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 flex items-center space-x-2"
        >
          <span>{showForm ? '✕' : '+'}</span>
          <span>{showForm ? 'Close' : 'Add Expense'}</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Today's Spending */}
        <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Today's Spending</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                {formatCurrency(todayTotal)}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-2xl">
              📅
            </div>
          </div>
        </div>

        {/* This Month */}
        <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">This Month</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                {formatCurrency(monthTotal)}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center text-2xl">
              📆
            </div>
          </div>
        </div>

        {/* Total Expenses */}
        <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Expenses</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                {formatCurrency(totalExpenses)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center text-2xl">
              💵
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Form and Budget */}
        <div className="space-y-6">
          {/* Add/Edit Form */}
          {showForm && (
            <ExpenseForm 
              editExpense={editingExpense} 
              onCancel={handleCancel} 
            />
          )}

          {/* Budget Card */}
          <BudgetCard />
        </div>

        {/* Right Column - Recent Transactions */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
              Recent Transactions
            </h2>
            {recentTransactions.length > 0 ? (
              <ExpenseList 
                expenses={recentTransactions} 
                onEdit={handleEdit}
                showEmpty={false}
              />
            ) : (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">📭</div>
                <p className="text-gray-500 dark:text-gray-400">
                  No transactions yet. Add your first expense!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

