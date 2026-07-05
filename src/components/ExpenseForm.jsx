import { useEffect, useState } from 'react'
import { FaPlus, FaPen, FaXmark } from 'react-icons/fa6'
import { CATEGORIES } from '../data/categories'

const EMPTY_FORM = {
  title: '',
  amount: '',
  category: CATEGORIES[0].name,
  date: new Date().toISOString().slice(0, 10),
  notes: '',
}

// Handles both "add" and "edit" flows. When `editingExpense` is passed in
// from App, the form pre-fills and switches its labels/button into edit
// mode; submitting always hands a plain expense object back up to App.
function ExpenseForm({ onSubmit, editingExpense, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: String(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date,
        notes: editingExpense.notes || '',
      })
      setErrors({})
    }
  }, [editingExpense])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.title.trim()) nextErrors.title = 'Give this expense a title.'
    if (!form.amount || Number(form.amount) <= 0) nextErrors.amount = 'Amount must be greater than 0.'
    if (!form.date) nextErrors.date = 'Pick a date.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    onSubmit({
      id: editingExpense ? editingExpense.id : Date.now(),
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
      notes: form.notes.trim(),
    })

    setForm(EMPTY_FORM)
    setErrors({})
  }

  const handleCancel = () => {
    setForm(EMPTY_FORM)
    setErrors({})
    onCancelEdit()
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h2>{editingExpense ? 'Edit expense' : 'New expense'}</h2>
        {editingExpense && (
          <button type="button" className="icon-btn" onClick={handleCancel} aria-label="Cancel edit">
            <FaXmark />
          </button>
        )}
      </div>

      <div className="form-grid">
        <label className="field field-wide">
          <span>Title</span>
          <input
            type="text"
            placeholder="e.g. Groceries"
            value={form.title}
            onChange={handleChange('title')}
          />
          {errors.title && <small className="field-error">{errors.title}</small>}
        </label>

        <label className="field">
          <span>Amount</span>
          <input
            type="number"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={handleChange('amount')}
          />
          {errors.amount && <small className="field-error">{errors.amount}</small>}
        </label>

        <label className="field">
          <span>Category</span>
          <select value={form.category} onChange={handleChange('category')}>
            {CATEGORIES.map((cat) => (
              <option key={cat.name} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Date</span>
          <input type="date" value={form.date} onChange={handleChange('date')} />
          {errors.date && <small className="field-error">{errors.date}</small>}
        </label>

        <label className="field field-wide">
          <span>Notes (optional)</span>
          <input
            type="text"
            placeholder="Anything worth remembering about this one?"
            value={form.notes}
            onChange={handleChange('notes')}
          />
        </label>
      </div>

      <button type="submit" className="btn-primary">
        {editingExpense ? <FaPen /> : <FaPlus />}
        {editingExpense ? 'Save changes' : 'Add expense'}
      </button>
    </form>
  )
}

export default ExpenseForm
