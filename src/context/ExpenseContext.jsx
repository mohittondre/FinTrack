import { createContext, useContext, useReducer, useEffect } from 'react'

const ExpenseContext = createContext()

// Initial state
const initialState = {
  expenses: [],
  budget: 10000,
  filter: {
    category: 'all',
    paymentMethod: 'all',
    dateRange: {
      start: '',
      end: ''
    },
    amountRange: {
      min: '',
      max: ''
    }
  }
}

// Action types
export const ActionTypes = {
  ADD_EXPENSE: 'ADD_EXPENSE',
  DELETE_EXPENSE: 'DELETE_EXPENSE',
  EDIT_EXPENSE: 'EDIT_EXPENSE',
  SET_BUDGET: 'SET_BUDGET',
  SET_FILTER: 'SET_FILTER',
  RESET_FILTER: 'RESET_FILTER',
  LOAD_EXPENSES: 'LOAD_EXPENSES'
}

// Reducer function
const expenseReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.ADD_EXPENSE:
      return {
        ...state,
        expenses: [...state.expenses, action.payload]
      }
    
    case ActionTypes.DELETE_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload)
      }
    
    case ActionTypes.EDIT_EXPENSE:
      return {
        ...state,
        expenses: state.expenses.map(expense => 
          expense.id === action.payload.id ? action.payload : expense
        )
      }
    
    case ActionTypes.SET_BUDGET:
      return {
        ...state,
        budget: action.payload
      }
    
    case ActionTypes.SET_FILTER:
      return {
        ...state,
        filter: { ...state.filter, ...action.payload }
      }
    
    case ActionTypes.RESET_FILTER:
      return {
        ...state,
        filter: initialState.filter
      }
    
    case ActionTypes.LOAD_EXPENSES:
      return {
        ...state,
        expenses: action.payload.expenses || [],
        budget: action.payload.budget || 10000
      }
    
    default:
      return state
  }
}

// Provider component
export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState)

  // Load from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses')
    const savedBudget = localStorage.getItem('budget')
    
    if (savedExpenses || savedBudget) {
      dispatch({
        type: ActionTypes.LOAD_EXPENSES,
        payload: {
          expenses: savedExpenses ? JSON.parse(savedExpenses) : [],
          budget: savedBudget ? JSON.parse(savedBudget) : 10000
        }
      })
    }
  }, [])

  // Save to localStorage on state change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(state.expenses))
    localStorage.setItem('budget', JSON.stringify(state.budget))
  }, [state.expenses, state.budget])

  // Action creators
  const addExpense = (expense) => {
    dispatch({ type: ActionTypes.ADD_EXPENSE, payload: expense })
  }

  const deleteExpense = (id) => {
    dispatch({ type: ActionTypes.DELETE_EXPENSE, payload: id })
  }

  const editExpense = (expense) => {
    dispatch({ type: ActionTypes.EDIT_EXPENSE, payload: expense })
  }

  const setBudget = (budget) => {
    dispatch({ type: ActionTypes.SET_BUDGET, payload: budget })
  }

  const setFilter = (filter) => {
    dispatch({ type: ActionTypes.SET_FILTER, payload: filter })
  }

  const resetFilter = () => {
    dispatch({ type: ActionTypes.RESET_FILTER })
  }

  // Filter expenses based on current filters
  const getFilteredExpenses = () => {
    let filtered = [...state.expenses]
    const { category, paymentMethod, dateRange, amountRange } = state.filter

    if (category !== 'all') {
      filtered = filtered.filter(expense => expense.category === category)
    }

    if (paymentMethod !== 'all') {
      filtered = filtered.filter(expense => expense.paymentMethod === paymentMethod)
    }

    if (dateRange.start) {
      filtered = filtered.filter(expense => new Date(expense.date) >= new Date(dateRange.start))
    }

    if (dateRange.end) {
      filtered = filtered.filter(expense => new Date(expense.date) <= new Date(dateRange.end))
    }

    if (amountRange.min) {
      filtered = filtered.filter(expense => expense.amount >= parseFloat(amountRange.min))
    }

    if (amountRange.max) {
      filtered = filtered.filter(expense => expense.amount <= parseFloat(amountRange.max))
    }

    return filtered
  }

  const value = {
    expenses: state.expenses,
    budget: state.budget,
    filter: state.filter,
    addExpense,
    deleteExpense,
    editExpense,
    setBudget,
    setFilter,
    resetFilter,
    getFilteredExpenses
  }

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  )
}

// Custom hook to use expense context
export const useExpense = () => {
  const context = useContext(ExpenseContext)
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider')
  }
  return context
}

export default ExpenseContext

