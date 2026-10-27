import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Navbar from './team/dev/Navbar';
import Footer from './team/dev/Footer';
import Home from './team/dev/Home';

import Customers from './team/aditya/Customers';

import Transactions from './team/sarthak/Transactions';
import Reminders from './team/sarthak/Reminders';

import Dashboard from './team/parth/Dashboard';
import Analytics from './team/parth/Analytics';
import Settings from './team/parth/Settings';

import Auth from './Auth';

const USER_KEY = 'apna-khata-user';

function getSavedUser() {
  return localStorage.getItem(USER_KEY);
}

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
        <Navbar
          onAuthClick={() => setShowAuth(true)}
          userName={userName}
          onLogout={handleLogout}
        />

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

        <Footer />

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