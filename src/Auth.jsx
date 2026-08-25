import { useState } from 'react'

// Auth component: handles both Login and Sign up
function Auth({ onLogin, onClose }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    // Simple validation
    if (mode === 'signup' && !form.name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!form.email.trim()) {
      setError('Please enter your email.')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    // For login we don't have a name in the form, use the email prefix as fallback
    const displayName = mode === 'signup'
      ? form.name.trim()
      : form.email.split('@')[0]

    // Pass the name up to App
    onLogin(displayName)
  }

  return (
    <main className="auth-page">
      <section className="auth-intro">
        <a className="brand auth-brand" href="#login">
          <span className="brand-mark">AK</span>
          <span>Apna_Khata</span>
        </a>
        <div className="intro-copy">
          <p className="eyebrow">Your everyday business notebook</p>
          <h1>Keep your khata clear, keep your mind clear.</h1>
          <p>Record credits, payments, and customer balances in one simple place.</p>
        </div>
        <div className="intro-note">
          <span>01</span>
          <p>Made for small businesses, with no complicated setup.</p>
        </div>
      </section>

      <section className="auth-card-wrap">
        <div className="auth-card">
          {/* Close button */}
          <button
            className="close-button auth-close"
            onClick={onClose}
            type="button"
            aria-label="Close"
          >
            ✕
          </button>

          <div className="auth-heading">
            <p className="eyebrow">Welcome to Apna_Khata</p>
            <h2>{mode === 'login' ? 'Log in to your account' : 'Create your account'}</h2>
            <p>{mode === 'login' ? 'Pick up right where you left off.' : 'Start keeping better records today.'}</p>
          </div>

          {/* Login / Sign up tabs */}
          <div className="auth-tabs" role="tablist">
            <button
              className={mode === 'login' ? 'auth-tab selected' : 'auth-tab'}
              onClick={() => { setMode('login'); setError('') }}
              role="tab"
              type="button"
            >
              Log in
            </button>
            <button
              className={mode === 'signup' ? 'auth-tab selected' : 'auth-tab'}
              onClick={() => { setMode('signup'); setError('') }}
              role="tab"
              type="button"
            >
              Sign up
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Name field — only shown during Sign up */}
            {mode === 'signup' && (
              <label>
                Your name
                <input
                  autoComplete="name"
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="e.g. Aman Sharma"
                  value={form.name}
                />
              </label>
            )}

            <label>
              Email address
              <input
                autoComplete="email"
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                placeholder="you@example.com"
                type="email"
                value={form.email}
              />
            </label>

            <label>
              Password
              <input
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                minLength="6"
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                placeholder="At least 6 characters"
                type="password"
                value={form.password}
              />
            </label>

            {/* Show any validation error */}
            {error && <p className="auth-error">{error}</p>}

            {mode === 'login' && (
              <button className="forgot-button" type="button">Forgot password?</button>
            )}

            <button className="primary-button full-button auth-submit" type="submit">
              {mode === 'login' ? 'Log in' : 'Create account'} <span>&#x2192;</span>
            </button>
          </form>

          <p className="auth-footnote">
            By continuing, you agree to keep your business records private and secure.
          </p>
        </div>
      </section>
    </main>
  )
}

export default Auth