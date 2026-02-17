import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { getCategoryBreakdown, formatCurrency } from '../../utils/calculations'

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white dark:bg-dark p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <p className="font-semibold text-gray-800 dark:text-white">
          {data.icon} {data.name}
        </p>
        <p className="text-primary font-bold">
          {formatCurrency(data.value)}
        </p>
      </div>
    )
  }
  return null
}

const ExpensePieChart = ({ expenses }) => {
  const data = getCategoryBreakdown(expenses)

  if (data.length === 0) {
    return (
      <div className="bg-white dark:bg-dark rounded-xl shadow-md p-8 text-center">
        <div className="text-5xl mb-4">📊</div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
          No Data to Display
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Add some expenses to see category breakdown
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-dark rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        📊 Category Distribution
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="bottom" 
              height={36}
              formatter={(value, entry) => {
                const item = entry.payload
                return <span className="text-gray-700 dark:text-gray-300">{item.icon} {value}</span>
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ExpensePieChart

