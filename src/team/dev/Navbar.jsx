import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

/**
 * Navbar Component (Dev's responsibility)
 * Ye component top navigation bar render karta hai.
 * React Router ke NavLink use karta hai jisse active route automatically highlight ho jata hai.
 */
function Navbar({ onAuthClick, userName, onLogout }) {
  // Navigation Links based on project requirements
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/customers', label: 'Customers' },
    { path: '/transactions', label: 'Transactions' },
    { path: '/reminders', label: 'Reminders' },
    { path: '/analytics', label: 'Analytics' },
    { path: '/settings', label: 'Settings' }
  ];

  function getInitials(name) {
    if (!name) return 'U';
    return name
      .trim()
      .split(' ')
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }

  return (
    <header className="topbar">
      {/* Brand logo & name */}
      <Link className="brand" to="/">
        <span className="brand-mark">AK</span>
        <span>SmartKhata AI</span>
      </Link>

      {/* Main navigation links */}
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end={item.path === '/'}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User profile / Auth buttons */}
      <div className="profile-block">
        {userName ? (
          <div className="user-info">
            <span className="user-avatar">{getInitials(userName)}</span>
            <span className="user-name" title={userName}>{userName}</span>
            <button className="auth-nav-link" onClick={onLogout} type="button">
              Log out
            </button>
          </div>
        ) : (
          <>
            <button className="auth-nav-link" onClick={onAuthClick} type="button">
              Log in
            </button>
            <button className="auth-nav-button" onClick={onAuthClick} type="button">
              Get Started
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
