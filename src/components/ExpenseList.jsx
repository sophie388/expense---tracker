import ExpenseItem from './ExpenseItem'
import { FaBoxOpen } from 'react-icons/fa6'

function ExpenseList({ expenses, onEdit, onDelete, hasAnyExpenses }) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state">
        <FaBoxOpen className="empty-icon" />
        <p className="empty-title">
          {hasAnyExpenses ? 'No expenses match your search or filter.' : 'No expenses logged yet.'}
        </p>
        <p className="empty-subtitle">
          {hasAnyExpenses
            ? 'Try clearing the search box or switching the category filter.'
            : 'Add your first one using the form above.'}
        </p>
      </div>
    )
  }

  return (
    <div className="expense-list-wrap">
      <div className="expense-list-header">
        <span></span>
        <span>Title</span>
        <span>Category</span>
        <span>Date</span>
        <span>Amount</span>
        <span>Actions</span>
      </div>
      <ul className="expense-list">
        {expenses.map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  )
}

export default ExpenseList
