import { useState } from 'react'

function Auth({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  function handleSubmit(event) {
    event.preventDefault()
    onLogin(form.name || 'Aman Store')
  }

  return (
    <main className="auth-page">
      <section className="auth-intro">
        <a className="brand auth-brand" href="#login"><span className="brand-mark">AK</span><span>Apna_Khata</span></a>
        <div className="intro-copy">
          <p className="eyebrow">Your everyday business notebook</p>
          <h1>Keep your khata clear, keep your mind clear.</h1>
          <p>Record credits, payments, and customer balances in one simple place.</p>
        </div>
        <div className="intro-note"><span>01</span><p>Made for small businesses, with no complicated setup.</p></div>
      </section>
      <section className="auth-card-wrap">
        <div className="auth-card">
          <div className="auth-heading"><p className="eyebrow">Welcome to Apna_Khata</p><h2>{mode === 'login' ? 'Log in to your account' : 'Create your account'}</h2><p>{mode === 'login' ? 'Pick up right where you left off.' : 'Start keeping better records today.'}</p></div>
          <div className="auth-tabs" role="tablist"><button className={mode === 'login' ? 'auth-tab selected' : 'auth-tab'} onClick={() => setMode('login')} role="tab" type="button">Log in</button><button className={mode === 'signup' ? 'auth-tab selected' : 'auth-tab'} onClick={() => setMode('signup')} role="tab" type="button">Sign up</button></div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === 'signup' && <label>Your name<input autoComplete="name" onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Aman Sharma" required value={form.name} /></label>}
            <label>Email address<input autoComplete="email" onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" required type="email" value={form.email} /></label>
            <label>Password<input autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength="6" onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 6 characters" required type="password" value={form.password} /></label>
            {mode === 'login' && <button className="forgot-button" type="button">Forgot password?</button>}
            <button className="primary-button full-button auth-submit" type="submit">{mode === 'login' ? 'Log in' : 'Create account'} <span>&#x2192;</span></button>
          </form>
          <p className="auth-footnote">By continuing, you agree to keep your business records private and secure.</p>
        </div>
      </section>
    </main>
  )
}

export default Auth