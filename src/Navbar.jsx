// Navbar receives userName (null = logged out, string = logged in)
function Navbar({ activePage, onPageChange, onAuthClick, userName, onLogout }) {
  const pages = ['Overview', 'Customers', 'Reports', 'Catalog']

  // Make initials avatar from the user's name e.g. "Aman Sharma" -> "AS"
  function getInitials(name) {
    return name
      .trim()
      .split(' ')
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
  }

  return (
    <header className="topbar">
      <a className="brand" href="#overview" onClick={() => onPageChange('Overview')}>
        <span className="brand-mark">AK</span>
        <span>Apna_Khata</span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        {pages.map((page) => (
          <button
            className={activePage === page ? 'nav-link active' : 'nav-link'}
            key={page}
            onClick={() => onPageChange(page)}
            type="button"
          >
            {page}
          </button>
        ))}
      </nav>

      <div className="profile-block">
        {userName ? (
          // Logged in: show avatar with initials + name + logout button
          <div className="user-info">
            <span className="user-avatar">{getInitials(userName)}</span>
            <span className="user-name">{userName}</span>
            <button className="auth-nav-link" onClick={onLogout} type="button">
              Log out
            </button>
          </div>
        ) : (
          // Logged out: show Login and Sign up buttons
          <>
            <button className="auth-nav-link" onClick={onAuthClick} type="button">Log in</button>
            <button className="auth-nav-button" onClick={onAuthClick} type="button">Sign up</button>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar