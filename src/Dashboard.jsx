import { useEffect, useState } from 'react'

const CUSTOMERS_STORAGE_KEY = 'apna-khata-customers'

const initialCustomers = [
  { name: 'Customer One', phone: '98XXXX0001', amount: 8400, type: 'gets', initials: 'CO', color: 'blue' },
  { name: 'Local Store', phone: '97XXXX0002', amount: 3250, type: 'gives', initials: 'LS', color: 'orange' },
  { name: 'Customer Two', phone: '99XXXX0003', amount: 2100, type: 'gets', initials: 'CT', color: 'purple' },
  { name: 'Customer Three', phone: '96XXXX0004', amount: 1750, type: 'gives', initials: 'CT', color: 'green' },
]

function getInitials(name) {
  return name
    .trim()
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function getStoredCustomers() {
  try {
    const storedCustomers = window.localStorage.getItem(CUSTOMERS_STORAGE_KEY)
    return storedCustomers ? JSON.parse(storedCustomers) : initialCustomers
  } catch {
    return initialCustomers
  }
}

function Dashboard() {
  const [customers, setCustomers] = useState(getStoredCustomers)
  const [showForm, setShowForm] = useState(false)
  const [toast, setToast] = useState('')
  const [form, setForm] = useState({ name: '', amount: '', type: 'gets' })

  useEffect(() => {
    window.localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers))
  }, [customers])

  function addEntry(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.amount) return

    const amount = Number(form.amount)
    const initials = getInitials(form.name)
    const customer = { name: form.name.trim(), phone: 'New customer', amount, type: form.type, initials, color: 'green' }
    setCustomers((current) => [customer, ...current])
    setForm({ name: '', amount: '', type: 'gets' })
    setShowForm(false)
    setToast('Entry added to your khata')
    window.setTimeout(() => setToast(''), 2600)
  }

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  return (
    <main className="dashboard-shell">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">Thursday, 20 August 2026</p>
          <p className="subheading">Here is what is happening with your khata today.</p>
        </div>
        <button className="primary-button" onClick={() => setShowForm(true)} type="button"><span>+</span> Add entry</button>
      </section>

      <section className="summary-grid" aria-label="Account summary">
        <article className="summary-card balance-card">
          <div className="card-label"><span className="card-icon">&#x2194;</span> Net balance</div>
        </article>
        <article className="summary-card">
          <div className="card-label"><span className="card-icon green-icon">&#x2191;</span> You will get</div>
        </article>
        <article className="summary-card">
          <div className="card-label"><span className="card-icon orange-icon">&#x2193;</span> You will give</div>
        </article>
      </section>

      <section className="panel bill-entry-section">
        <div className="panel-heading"><div><h2>Bill entry</h2><p>Record a credit or payment in your khata.</p></div></div>
        <form className="bill-entry-form" onSubmit={addEntry}>
          <label>Customer name<input onChange={(event) => updateForm('name', event.target.value)} placeholder="e.g. Mohan General Store" value={form.name} /></label>
          <label>Amount<input min="1" onChange={(event) => updateForm('amount', event.target.value)} placeholder="0" type="number" value={form.amount} /></label>
          <fieldset><legend>This amount is</legend><label className="choice"><input checked={form.type === 'gets'} onChange={() => updateForm('type', 'gets')} type="radio" /> You will get</label><label className="choice"><input checked={form.type === 'gives'} onChange={() => updateForm('type', 'gives')} type="radio" /> You will give</label></fieldset>
          <button className="primary-button" type="submit">Save bill</button>
        </form>
      </section>

      {showForm && <div className="modal-backdrop" onClick={() => setShowForm(false)}><form className="entry-form" onClick={(event) => event.stopPropagation()} onSubmit={addEntry}><div className="form-heading"><div><p className="eyebrow">New transaction</p><h2>Add to khata</h2></div><button className="close-button" onClick={() => setShowForm(false)} type="button">x</button></div><label>Customer name<input autoFocus onChange={(event) => updateForm('name', event.target.value)} placeholder="e.g. Mohan General Store" value={form.name} /></label><label>Amount<input min="1" onChange={(event) => updateForm('amount', event.target.value)} placeholder="0" type="number" value={form.amount} /></label><fieldset><legend>This amount is</legend><label className="choice"><input checked={form.type === 'gets'} onChange={() => updateForm('type', 'gets')} type="radio" /> You will get</label><label className="choice"><input checked={form.type === 'gives'} onChange={() => updateForm('type', 'gives')} type="radio" /> You will give</label></fieldset><button className="primary-button full-button" type="submit">Save entry</button></form></div>}
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  )
}

export default Dashboard