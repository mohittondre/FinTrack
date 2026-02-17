// Utility functions for expense calculations

export const CATEGORIES = [
  { name: 'Food', icon: '🍔', color: '#ef4444' },
  { name: 'Transport', icon: '🚗', color: '#f59e0b' },
  { name: 'Shopping', icon: '🛒', color: '#8b5cf6' },
  { name: 'Bills', icon: '📄', color: '#06b6d4' },
  { name: 'Entertainment', icon: '🎬', color: '#ec4899' },
  { name: 'Others', icon: '📦', color: '#6b7280' }
]

export const PAYMENT_METHODS = ['Cash', 'UPI', 'Card', 'Bank Transfer']

// Get category icon and color
export const getCategoryInfo = (categoryName) => {
  const category = CATEGORIES.find(c => c.name === categoryName)
  return category || { name: categoryName, icon: '📦', color: '#6b7280' }
}

// Get today's date in YYYY-MM-DD format
export const getTodayDate = () => {
  return new Date().toISOString().split('T')[0]
}

// Get current month in YYYY-MM format
export const getCurrentMonth = () => {
  return new Date().toISOString().slice(0, 7)
}

// Calculate total expenses
export const calculateTotal = (expenses) => {
  return expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0)
}

// Calculate today's total
export const calculateTodayTotal = (expenses) => {
  const today = getTodayDate()
  return expenses
    .filter(expense => expense.date === today)
    .reduce((sum, expense) => sum + parseFloat(expense.amount), 0)
}

// Calculate this month's total
export const calculateMonthTotal = (expenses) => {
  const currentMonth = getCurrentMonth()
  return expenses
    .filter(expense => expense.date.startsWith(currentMonth))
    .reduce((sum, expense) => sum + parseFloat(expense.amount), 0)
}

// Get category-wise breakdown
export const getCategoryBreakdown = (expenses) => {
  const breakdown = {}
  
  expenses.forEach(expense => {
    const category = expense.category
    if (!breakdown[category]) {
      breakdown[category] = 0
    }
    breakdown[category] += parseFloat(expense.amount)
  })

  return CATEGORIES.map(cat => ({
    name: cat.name,
    value: breakdown[cat.name] || 0,
    icon: cat.icon,
    color: cat.color
  })).filter(item => item.value > 0)
}

// Get weekly expenses for bar chart
export const getWeeklyExpenses = (expenses) => {
  const today = new Date()
  const weekData = []
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' })
    
    const dayTotal = expenses
      .filter(expense => expense.date === dateStr)
      .reduce((sum, expense) => sum + parseFloat(expense.amount), 0)
    
    weekData.push({
      day: dayName,
      amount: dayTotal
    })
  }
  
  return weekData
}

// Get monthly trend for line chart
export const getMonthlyTrend = (expenses) => {
  const trend = []
  
  for (let i = 5; i >= 0; i--) {
    const date = new Date()
    date.setMonth(date.getMonth() - i)
    const monthStr = date.toISOString().slice(0, 7)
    const monthName = date.toLocaleDateString('en-US', { month: 'short' })
    
    const monthTotal = expenses
      .filter(expense => expense.date.startsWith(monthStr))
      .reduce((sum, expense) => sum + parseFloat(expense.amount), 0)
    
    trend.push({
      month: monthName,
      amount: monthTotal
    })
  }
  
  return trend
}

// Get recent transactions
export const getRecentTransactions = (expenses, limit = 5) => {
  return [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit)
}

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

// Export expenses to CSV
export const exportToCSV = (expenses) => {
  const headers = ['Date', 'Title', 'Amount', 'Category', 'Payment Method', 'Notes']
  const rows = expenses.map(expense => [
    expense.date,
    expense.title,
    expense.amount,
    expense.category,
    expense.paymentMethod,
    expense.notes || ''
  ])

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `expenses_${getTodayDate()}.csv`
  link.click()
}

