import { FaBookOpen } from 'react-icons/fa'

// Simple header that gives the app its identity: a ledger book, not a
// generic "dashboard" — sets the tone for the rest of the UI.
function Navbar() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-icon">
          <FaBookOpen />
        </span>
        <div>
          <h1 className="navbar-title">Ledger</h1>
          <p className="navbar-subtitle">Personal expense tracker</p>
        </div>
      </div>
      <p className="navbar-date">{today}</p>
    </header>
  )
}

export default Navbar
