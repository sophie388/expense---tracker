import { FaPen, FaTrash } from 'react-icons/fa6'
import { getCategory } from '../data/categories'

const formatCurrency = (value) =>
  `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })

function ExpenseItem({ expense, onEdit, onDelete }) {
  const category = getCategory(expense.category)
  const Icon = category.icon

  return (
    <li className="expense-item">
      <span className="expense-category-icon" style={{ background: category.color + '1a', color: category.color }}>
        <Icon />
      </span>

      <div className="expense-main">
        <p className="expense-title">{expense.title}</p>
        {expense.notes && <p className="expense-notes">{expense.notes}</p>}
      </div>

      <span className="expense-tag" style={{ color: category.color, background: category.color + '14' }}>
        {expense.category}
      </span>

      <span className="expense-date">{formatDate(expense.date)}</span>

      <span className="expense-amount">{formatCurrency(expense.amount)}</span>

      <span className="expense-actions">
        <button className="icon-btn" onClick={() => onEdit(expense)} aria-label={`Edit ${expense.title}`}>
          <FaPen />
        </button>
        <button
          className="icon-btn icon-btn-danger"
          onClick={() => onDelete(expense.id)}
          aria-label={`Delete ${expense.title}`}
        >
          <FaTrash />
        </button>
      </span>
    </li>
  )
}

export default ExpenseItem
