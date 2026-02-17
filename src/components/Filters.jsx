import { useExpense } from '../context/ExpenseContext'
import { CATEGORIES, PAYMENT_METHODS } from '../utils/calculations'

const Filters = ({ showFilters = true }) => {
  const { filter, setFilter, resetFilter } = useExpense()

  const handleChange = (name, value) => {
    setFilter({ [name]: value })
  }

  const handleDateRangeChange = (type, value) => {
    setFilter({
      dateRange: {
        ...filter.dateRange,
        [type]: value
      }
    })
  }

  const handleAmountRangeChange = (type, value) => {
    setFilter({
      amountRange: {
        ...filter.amountRange,
        [type]: value
      }
    })
  }

  const hasActiveFilters = () => {
    return (
      filter.category !== 'all' ||
      filter.paymentMethod !== 'all' ||
      filter.dateRange.start !== '' ||
      filter.dateRange.end !== '' ||
      filter.amountRange.min !== '' ||
      filter.amountRange.max !== ''
    )
  }

  return (
    <div className="bg-white dark:bg-dark rounded-xl shadow-md p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          🔍 Filters
        </h3>
        {hasActiveFilters() && (
          <button
            onClick={resetFilter}
            className="text-sm text-primary hover:text-indigo-700 font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Category
          </label>
          <select
            value={filter.category}
            onChange={(e) => handleChange('category', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat.name} value={cat.name}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Payment Method Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Payment Method
          </label>
          <select
            value={filter.paymentMethod}
            onChange={(e) => handleChange('paymentMethod', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white"
          >
            <option value="all">All Methods</option>
            {PAYMENT_METHODS.map(method => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>

        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Date Range
          </label>
          <div className="flex gap-2">
            <input
              type="date"
              value={filter.dateRange.start}
              onChange={(e) => handleDateRangeChange('start', e.target.value)}
              className="w-1/2 px-2 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white"
              placeholder="Start"
            />
            <input
              type="date"
              value={filter.dateRange.end}
              onChange={(e) => handleDateRangeChange('end', e.target.value)}
              className="w-1/2 px-2 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white"
              placeholder="End"
            />
          </div>
        </div>

        {/* Amount Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Amount Range (₹)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={filter.amountRange.min}
              onChange={(e) => handleAmountRangeChange('min', e.target.value)}
              className="w-1/2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white"
              placeholder="Min"
              min="0"
            />
            <input
              type="number"
              value={filter.amountRange.max}
              onChange={(e) => handleAmountRangeChange('max', e.target.value)}
              className="w-1/2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-white"
              placeholder="Max"
              min="0"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Filters

