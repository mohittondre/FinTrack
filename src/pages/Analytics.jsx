import { useExpense } from '../context/ExpenseContext'
import ExpensePieChart from '../components/Charts/PieChart'
import ExpenseBarChart from '../components/Charts/BarChart'
import ExpenseLineChart from '../components/Charts/LineChart'
import { getCategoryBreakdown, formatCurrency, calculateTotal } from '../utils/calculations'

const Analytics = () => {
  const { expenses } = useExpense()

  const categoryData = getCategoryBreakdown(expenses)
  const totalExpenses = calculateTotal(expenses)

  // Get top spending category
  const topCategory = categoryData.length > 0 
    ? categoryData.reduce((max, cat) => cat.value > max.value ? cat : max, categoryData[0])
    : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          📈 Analytics
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Visualize your spending patterns
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Spent</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
            {formatCurrency(totalExpenses)}
          </p>
        </div>
        
        <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Transactions</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
            {expenses.length}
          </p>
        </div>
        
        <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">Top Category</p>
          {topCategory ? (
            <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
              {topCategory.icon} {topCategory.name}
            </p>
          ) : (
            <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
              -
            </p>
          )}
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <ExpensePieChart expenses={expenses} />
        
        {/* Bar Chart */}
        <ExpenseBarChart expenses={expenses} />
      </div>

      {/* Line Chart - Full Width */}
      <ExpenseLineChart expenses={expenses} />

      {/* Category Breakdown Table */}
      <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          📊 Category Breakdown
        </h3>
        
        {categoryData.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Category</th>
                  <th className="text-right py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Amount</th>
                  <th className="text-right py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Percentage</th>
                  <th className="text-right py-3 px-4 text-gray-600 dark:text-gray-400 font-medium">Visual</th>
                </tr>
              </thead>
              <tbody>
                {categoryData
                  .sort((a, b) => b.value - a.value)
                  .map((category, index) => (
                    <tr 
                      key={category.name} 
                      className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <td className="py-3 px-4">
                        <span className="flex items-center space-x-2">
                          <span className="text-xl">{category.icon}</span>
                          <span className="font-medium text-gray-800 dark:text-white">{category.name}</span>
                        </span>
                      </td>
                      <td className="text-right py-3 px-4 text-gray-800 dark:text-white font-semibold">
                        {formatCurrency(category.value)}
                      </td>
                      <td className="text-right py-3 px-4 text-gray-600 dark:text-gray-400">
                        {totalExpenses > 0 ? ((category.value / totalExpenses) * 100).toFixed(1) : 0}%
                      </td>
                      <td className="py-3 px-4">
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="h-2 rounded-full"
                            style={{ 
                              width: `${totalExpenses > 0 ? (category.value / totalExpenses) * 100 : 0}%`,
                              backgroundColor: category.color
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">📊</div>
            <p className="text-gray-500 dark:text-gray-400">
              No data to display. Add some expenses to see the breakdown!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Analytics

