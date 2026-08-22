function Navbar({ activePage, onPageChange, onAuthClick }) {
  const pages = ['Overview', 'Customers', 'Reports']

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
        <button className="auth-nav-link" onClick={onAuthClick} type="button">Log in</button>
        <button className="auth-nav-button" onClick={onAuthClick} type="button">Sign up</button>
      </div>
    </header>
  )
}

export default Navbar