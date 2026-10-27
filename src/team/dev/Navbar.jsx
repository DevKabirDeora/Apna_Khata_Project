import { NavLink, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTheme } from '../../context/ThemeContext';
import { useBusiness } from '../../context/BusinessContext';
import './Navbar.css';

function Navbar({ onAuthClick, userName, onLogout }) {
  const { theme, toggleTheme } = useTheme();
  const { businessProfile } = useBusiness();

  const customersList = useSelector((state) => state.customers.customersList);
  const pendingRemindersCount = customersList.filter(
    (c) => c.type === 'gets' && Number(c.balance) > 0
  ).length;

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/customers', label: 'Customers' },
    { path: '/transactions', label: 'Transactions' },
    {
      path: '/reminders',
      label: 'Reminders',
      badge: pendingRemindersCount > 0 ? pendingRemindersCount : null
    },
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
      <Link className="brand" to="/" title={`Business: ${businessProfile.name}`}>
        <span className="brand-mark">AK</span>
        <span>SmartKhata AI</span>
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            end={item.path === '/'}
          >
            {item.label}
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="profile-block">
        <button
          className="auth-nav-link"
          onClick={toggleTheme}
          type="button"
          title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          style={{ fontSize: '16px', padding: '6px' }}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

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
