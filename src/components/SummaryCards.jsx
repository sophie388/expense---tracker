import { FaWallet, FaListOl, FaArrowTrendUp, FaClockRotateLeft } from 'react-icons/fa6'
import { getCategory } from '../data/categories'

// Formats a number as Indian Rupees with two decimal places.
const formatCurrency = (value) =>
  `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

// Pure calculation helpers kept outside the component body so they stay
// easy to test and read independently of render logic.
function computeStats(expenses) {
  const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const totalTransactions = expenses.length
  const averageExpense = totalTransactions ? totalAmount / totalTransactions : 0

  const highestExpense = expenses.reduce(
    (max, exp) => (exp.amount > (max?.amount ?? -Infinity) ? exp : max),
    null
  )

  const mostRecentExpense = expenses.reduce((latest, exp) => {
    if (!latest) return exp
    return new Date(exp.date) > new Date(latest.date) ? exp : latest
  }, null)

  return { totalAmount, totalTransactions, averageExpense, highestExpense, mostRecentExpense }
}

function SummaryCards({ expenses }) {
  const { totalAmount, totalTransactions, averageExpense, highestExpense, mostRecentExpense } =
    computeStats(expenses)

  const cards = [
    {
      label: 'Total spent',
      value: formatCurrency(totalAmount),
      icon: <FaWallet />,
      tone: 'accent',
    },
    {
      label: 'Transactions',
      value: totalTransactions,
      icon: <FaListOl />,
      tone: 'neutral',
    },
    {
      label: 'Average expense',
      value: totalTransactions ? formatCurrency(averageExpense) : '—',
      icon: <FaArrowTrendUp />,
      tone: 'neutral',
    },
    {
      label: 'Highest expense',
      value: highestExpense ? formatCurrency(highestExpense.amount) : '—',
      caption: highestExpense?.title,
      icon: <FaArrowTrendUp />,
      tone: 'warn',
      dot: highestExpense ? getCategory(highestExpense.category).color : null,
    },
    {
      label: 'Most recent',
      value: mostRecentExpense ? formatCurrency(mostRecentExpense.amount) : '—',
      caption: mostRecentExpense?.title,
      icon: <FaClockRotateLeft />,
      tone: 'neutral',
      dot: mostRecentExpense ? getCategory(mostRecentExpense.category).color : null,
    },
  ]

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <div className={`summary-card tone-${card.tone}`} key={card.label}>
          <div className="summary-card-top">
            <span className="summary-card-icon">{card.icon}</span>
            {card.dot && <span className="summary-card-dot" style={{ background: card.dot }} />}
          </div>
          <p className="summary-card-value">{card.value}</p>
          <p className="summary-card-label">{card.label}</p>
          {card.caption && <p className="summary-card-caption">{card.caption}</p>}
        </div>
      ))}
    </section>
  )
}

export default SummaryCards
