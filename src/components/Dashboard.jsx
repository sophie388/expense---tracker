import SummaryCards from './SummaryCards'

// Thin wrapper so App.jsx reads cleanly as Navbar / Dashboard / Form / List,
// and so the "dashboard" concept has a single place to grow if more
// widgets (like a chart) get added later.
function Dashboard({ expenses }) {
  return (
    <section className="dashboard">
      <div className="dashboard-heading">
        <h2>Overview</h2>
        <p>Where your money has been going.</p>
      </div>
      <SummaryCards expenses={expenses} />
    </section>
  )
}

export default Dashboard
