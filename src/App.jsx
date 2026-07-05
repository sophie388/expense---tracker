import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import SearchBar from './components/SearchBar'
import Filter from './components/Filter'
import './App.css'

const STORAGE_KEY = 'ledger.expenses'

// Reads any previously saved expenses on first load so a page refresh
// never loses data. Wrapped in try/catch in case localStorage is
// unavailable or the saved value is somehow corrupted.
function loadExpenses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function App() {
  const [expenses, setExpenses] = useState(loadExpenses)
  const [editingExpense, setEditingExpense] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortBy, setSortBy] = useState('latest')

  // Persist to localStorage every time the expense list changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  }, [expenses])

  const handleAddOrUpdate = (expenseData) => {
    setExpenses((prev) => {
      const exists = prev.some((exp) => exp.id === expenseData.id)
      if (exists) {
        return prev.map((exp) => (exp.id === expenseData.id ? expenseData : exp))
      }
      return [expenseData, ...prev]
    })
    setEditingExpense(null)
  }

  const handleEdit = (expense) => {
    setEditingExpense(expense)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => setEditingExpense(null)

  const handleDelete = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id))
    if (editingExpense?.id === id) setEditingExpense(null)
  }

  // Search -> filter -> sort pipeline, recomputed only when an input changes.
  const visibleExpenses = useMemo(() => {
    let result = [...expenses]

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase()
      result = result.filter((exp) => exp.title.toLowerCase().includes(term))
    }

    if (categoryFilter !== 'All') {
      result = result.filter((exp) => exp.category === categoryFilter)
    }

    switch (sortBy) {
      case 'oldest':
        result.sort((a, b) => new Date(a.date) - new Date(b.date))
        break
      case 'highest':
        result.sort((a, b) => b.amount - a.amount)
        break
      case 'lowest':
        result.sort((a, b) => a.amount - b.amount)
        break
      case 'latest':
      default:
        result.sort((a, b) => new Date(b.date) - new Date(a.date))
        break
    }

    return result
  }, [expenses, searchTerm, categoryFilter, sortBy])

  return (
    <div className="page">
      <div className="page-inner">
        <Navbar />
        <Dashboard expenses={expenses} />

        <ExpenseForm
          onSubmit={handleAddOrUpdate}
          editingExpense={editingExpense}
          onCancelEdit={handleCancelEdit}
        />

        <section className="list-section">
          <div className="list-section-header">
            <h2>Expenses</h2>
            <div className="list-controls">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
              <Filter
                category={categoryFilter}
                onCategoryChange={setCategoryFilter}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            </div>
          </div>

          <ExpenseList
            expenses={visibleExpenses}
            onEdit={handleEdit}
            onDelete={handleDelete}
            hasAnyExpenses={expenses.length > 0}
          />
        </section>
      </div>
    </div>
  )
}

export default App
