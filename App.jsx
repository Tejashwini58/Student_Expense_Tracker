import { useEffect, useState } from 'react'
import axios from 'axios'
import Login from './pages/Login'
import Expenses from './pages/Expenses'
import Budget from './pages/Budget'
import Reports from './pages/Reports'
import Profile from './pages/Profile'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activePage, setActivePage] = useState('Dashboard')
  const [dashboard, setDashboard] = useState(null)
  const [message, setMessage] = useState('')

  const fetchDashboard = async () => {
    try {
      const now = new Date()
      const response = await axios.get(`http://localhost:5000/api/dashboard/summary?month=${now.getMonth()+1}&year=${now.getFullYear()}`, { withCredentials: true })
      setDashboard(response.data)
      setMessage('')
    } catch (error) { setMessage(error.response?.data?.message || 'Unable to load dashboard.') }
  }

  useEffect(() => {
    axios.get('http://localhost:5000/api/auth/profile', { withCredentials: true })
      .then(() => setIsLoggedIn(true))
      .catch(() => setIsLoggedIn(false))
  }, [])

  useEffect(() => { if (isLoggedIn && activePage === 'Dashboard') fetchDashboard() }, [isLoggedIn, activePage])

  const handleLogout = async () => {
    try { await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true }) }
    catch (error) { console.error('Logout failed:', error) }
    setIsLoggedIn(false); setDashboard(null); setActivePage('Dashboard')
  }

  if (!isLoggedIn) return <Login onLogin={() => { setIsLoggedIn(true); setActivePage('Dashboard') }} />

  return <div className="app-layout">
    <aside className="sidebar"><div className="brand">ExpenseTrack</div><p className="sidebar-caption">STUDENT FINANCE</p>
      {['Dashboard','Expenses','Budget','Reports','Profile'].map(page => <button key={page} className={`nav-button ${activePage === page ? 'active' : ''}`} onClick={() => setActivePage(page)}>{page}</button>)}
      <button className="logout-button" onClick={handleLogout}>Logout</button>
    </aside>
    <div className="page-area">
      {activePage === 'Expenses' ? <Expenses /> : activePage === 'Budget' ? <Budget /> : activePage === 'Reports' ? <Reports /> : activePage === 'Profile' ? <Profile /> :
        <main className="main-content"><div className="page-heading"><div><h1>Dashboard</h1><p>Here is your monthly expense overview.</p></div><button className="secondary-button" onClick={fetchDashboard}>Refresh</button></div>
          {message && <p className="message">{message}</p>}
          {dashboard && <><div className="stats-grid"><article className="stat-card"><span>Monthly Budget</span><strong>₹{dashboard.totalBudget.toLocaleString('en-IN')}</strong></article><article className="stat-card"><span>Total Expenses</span><strong>₹{dashboard.totalExpenses.toLocaleString('en-IN')}</strong></article><article className="stat-card"><span>Remaining Balance</span><strong>₹{dashboard.remainingBalance.toLocaleString('en-IN')}</strong></article></div>
            <section className="panel"><h2>Recent Transactions</h2>{dashboard.recentExpenses.length ? dashboard.recentExpenses.map(item=><div className="transaction-row" key={item._id}><span>{item.title}<small>{item.category} · {item.date?.slice(0,10)}</small></span><strong>₹{item.amount.toLocaleString('en-IN')}</strong></div>) : <p>No expenses recorded this month.</p>}</section>
            <section className="panel"><h2>Spending by Category</h2>{dashboard.categoryBreakdown.length ? dashboard.categoryBreakdown.map(item=><div className="breakdown-row" key={item.category}><span>{item.category}</span><strong>₹{item.total.toLocaleString('en-IN')}</strong></div>) : <p>No category data available.</p>}</section></>}
        </main>}
    </div>
  </div>
}
export default App
