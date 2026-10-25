import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Team Member 1: Dev (Layout & Landing)
import Navbar from './team/dev/Navbar';
import Footer from './team/dev/Footer';
import Home from './team/dev/Home';

// Team Member 2: Aditya (Customers)
import Customers from './team/aditya/Customers';

// Team Member 3: Sarthak (Transactions & Reminders)
import Transactions from './team/sarthak/Transactions';
import Reminders from './team/sarthak/Reminders';

// Team Member 4: Parth (Dashboard, Analytics, Settings)
import Dashboard from './team/parth/Dashboard';
import Analytics from './team/parth/Analytics';
import Settings from './team/parth/Settings';

// Auth Modal
import Auth from './Auth';

const USER_KEY = 'apna-khata-user';

function getSavedUser() {
  return localStorage.getItem(USER_KEY);
}

/**
 * 404 Not Found Page
 */
function NotFound() {
  return (
    <div style={{ padding: '80px 20px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', color: 'var(--green-dark)', marginBottom: '12px' }}>404</h1>
      <h2 style={{ marginBottom: '16px' }}>Page Not Found</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '24px' }}>
        The page you are looking for does not exist in SmartKhata AI.
      </p>
      <Link to="/" className="primary-button">
        Return to Home
      </Link>
    </div>
  );
}

/**
 * Main App Router Component
 * Connects all four team folders with React Router DOM.
 * Keeps existing UI intact and simple for CSE second-semester understanding!
 */
function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [userName, setUserName] = useState(getSavedUser);

  function handleLogin(name) {
    localStorage.setItem(USER_KEY, name);
    setUserName(name);
    setShowAuth(false);
  }

  function handleLogout() {
    localStorage.removeItem(USER_KEY);
    setUserName(null);
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Top Navigation - Dev */}
        <Navbar
          onAuthClick={() => setShowAuth(true)}
          userName={userName}
          onLogout={handleLogout}
        />

        {/* Central Router Outlet */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard userName={userName} />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/:customerId" element={<Customers />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        {/* Footer - Dev */}
        <Footer />

        {/* Authentication Modal Overlay */}
        {showAuth && (
          <div className="auth-overlay">
            <Auth onLogin={handleLogin} onClose={() => setShowAuth(false)} />
          </div>
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;