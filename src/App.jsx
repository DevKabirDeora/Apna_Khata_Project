import { useState } from 'react'
import Auth from './Auth'
import Dashboard from './Dashboard'
import Footer from './Footer'
import Navbar from './Navbar'
import './App.css'

// The key we use to store the user's name in localStorage
const USER_KEY = 'apna-khata-user'

// Step 1: Read the saved name from localStorage when the app starts.
// If no name is saved, this returns null (meaning: not logged in).
function getSavedUser() {
  return localStorage.getItem(USER_KEY) // returns a string or null
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [showAuth, setShowAuth] = useState(false)

  // Step 2: Use the saved name as the starting value.
  // So if the user was logged in before, they stay logged in after refresh.
  const [userName, setUserName] = useState(getSavedUser)

  // Called by Auth when user logs in or signs up
  function handleLogin(name) {
    // Step 3: Save the name to localStorage so it survives a page refresh
    localStorage.setItem(USER_KEY, name)
    setUserName(name)
    setShowAuth(false)
  }

  // Called by Navbar when user clicks "Log out"
  function handleLogout() {
    // Step 4: Remove the name from localStorage so the user is fully logged out
    localStorage.removeItem(USER_KEY)
    setUserName(null)
  }

  return (
    <div className="app">
      <Navbar
        activePage={activePage}
        onPageChange={setActivePage}
        onAuthClick={() => setShowAuth(true)}
        userName={userName}
        onLogout={handleLogout}
      />
      <Dashboard activePage={activePage} userName={userName} />
      <Footer />
      {showAuth && (
        <div className="auth-overlay">
          <Auth onLogin={handleLogin} onClose={() => setShowAuth(false)} />
        </div>
      )}
    </div>
  )
}

export default App