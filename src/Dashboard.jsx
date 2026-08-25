import { useEffect, useState } from 'react'

// ── localStorage key ──────────────────────────────────────────
// This is the name we use to save entries in the browser's storage
const ENTRIES_KEY = 'apna-khata-entries'

// ── Default entries shown the very first time ─────────────────
const defaultEntries = [
  { id: 1, name: 'Customer One',   phone: '98XXXX0001', amount: 8400, type: 'gets',  initials: 'CO', color: 'blue'   },
  { id: 2, name: 'Local Store',    phone: '97XXXX0002', amount: 3250, type: 'gives', initials: 'LS', color: 'orange' },
  { id: 3, name: 'Customer Two',   phone: '99XXXX0003', amount: 2100, type: 'gets',  initials: 'CT', color: 'purple' },
  { id: 4, name: 'Customer Three', phone: '96XXXX0004', amount: 1750, type: 'gives', initials: 'CT', color: 'green'  },
]

// ── Step 1: Load entries from localStorage when the app starts ─
// If nothing is saved yet, use the default entries above
function loadEntries() {
  try {
    const saved = localStorage.getItem(ENTRIES_KEY)  // read from browser storage
    return saved ? JSON.parse(saved) : defaultEntries // parse JSON string back to array
  } catch {
    return defaultEntries // if something goes wrong, use defaults
  }
}

// ── Step 2: Save entries to localStorage whenever they change ──
function saveEntries(entries) {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries)) // convert array to JSON string and save
}

// ── Helper: get 2-letter initials from a name ─────────────────
// e.g. "Aman Sharma" → "AS"
function getInitials(name) {
  return name
    .trim()
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// ── Helper: format number as Indian Rupees ─────────────────────
// e.g. 8400 → "₹8,400"
function formatAmount(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN')
}

// ── Helper: today's date as a readable string ──────────────────
function getTodayString() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })
}

// ── Helper: greeting based on current time ─────────────────────
function getGreeting() {
  const hour = new Date().getHours()
  if (hour >= 5  && hour < 12) return 'Good Morning'
  if (hour >= 12 && hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

function getGreetingEmoji() {
  const hour = new Date().getHours()
  if (hour >= 0  && hour < 12) return ''
  if (hour >= 12 && hour <= 24) return ''
}

// ── Avatar color palette ───────────────────────────────────────
const colors = ['blue', 'orange', 'purple', 'green', 'red']

// ── Main Dashboard component ───────────────────────────────────
function Dashboard({ activePage, userName }) {

  // Load entries from localStorage as the starting value
  const [entries, setEntries] = useState(loadEntries)

  // Form fields state
  const [form, setForm] = useState({ name: '', amount: '', type: 'gets' })

  // Toast notification text (shown briefly after adding entry)
  const [toast, setToast] = useState('')

  // Counter used to give each entry a unique id
  const [nextId, setNextId] = useState(() => {
    const saved = loadEntries()
    // Start the next id after the highest existing id
    return saved.length > 0 ? Math.max(...saved.map(e => e.id)) + 1 : 1
  })

  // ── Step 3: Whenever entries change, save them to localStorage ──
  useEffect(() => {
    saveEntries(entries) // save the latest list every time it updates
  }, [entries])

  // ── Add a new entry ────────────────────────────────────────────
  function addEntry(event) {
    event.preventDefault() // stop page from refreshing

    // Don't add if name or amount is empty
    if (!form.name.trim() || !form.amount) return

    // Build the new entry object
    const newEntry = {
      id:       nextId,                            // unique id
      name:     form.name.trim(),                  // customer name
      phone:    'New customer',                    // placeholder phone
      amount:   Number(form.amount),               // convert string to number
      type:     form.type,                         // 'gets' or 'gives'
      initials: getInitials(form.name),            // 2-letter initials
      color:    colors[nextId % colors.length],    // pick a color from the list
    }

    // Add new entry to the TOP of the list
    setEntries((current) => [newEntry, ...current])

    // Increase the id counter for next time
    setNextId((n) => n + 1)

    // Clear the form
    setForm({ name: '', amount: '', type: 'gets' })

    // Show a success message for 2.5 seconds
    setToast('✅ Entry added to your khata!')
    setTimeout(() => setToast(''), 2500)
  }

  // ── Delete an entry by its id ──────────────────────────────────
  function deleteEntry(id) {
    // Keep all entries EXCEPT the one with the matching id
    setEntries((current) => current.filter((entry) => entry.id !== id))
    setToast('🗑️ Entry removed.')
    setTimeout(() => setToast(''), 2000)
  }

  // ── Update a single form field ─────────────────────────────────
  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  // ── Calculate summary totals ───────────────────────────────────
  const totalGets  = entries.filter(e => e.type === 'gets').reduce((sum, e) => sum + e.amount, 0)
  const totalGives = entries.filter(e => e.type === 'gives').reduce((sum, e) => sum + e.amount, 0)
  const netBalance = totalGets - totalGives

  // ── Build greeting heading ─────────────────────────────────────
  const greeting = getGreeting()
  const emoji    = getGreetingEmoji()
  const welcomeHeading = userName
    ? `${greeting}, ${userName}! ${emoji}`
    : `${greeting}! ${emoji}`

  return (
    <main className="dashboard-shell">

      {/* ── Welcome row ── */}
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{getTodayString()}</p>
          <h1 className="welcome-heading">{welcomeHeading}</h1>
          <p className="subheading">Here is what is happening with your khata today.</p>
        </div>
      </section>

      {/* ── Summary cards (live totals from entries) ── */}
      <section className="summary-grid" aria-label="Account summary">
        <article className="summary-card balance-card">
          <div className="card-label"><span className="card-icon">&#x2194;</span> Net balance</div>
          <p className="card-amount">{formatAmount(Math.abs(netBalance))}</p>
          <p className="card-note">{netBalance >= 0 ? 'You will receive' : 'You will pay'}</p>
        </article>
        <article className="summary-card">
          <div className="card-label"><span className="card-icon green-icon">&#x2191;</span> You will get</div>
          <p className="card-amount">{formatAmount(totalGets)}</p>
          <p className="card-note">{entries.filter(e => e.type === 'gets').length} entries</p>
        </article>
        <article className="summary-card">
          <div className="card-label"><span className="card-icon orange-icon">&#x2193;</span> You will give</div>
          <p className="card-amount">{formatAmount(totalGives)}</p>
          <p className="card-note">{entries.filter(e => e.type === 'gives').length} entries</p>
        </article>
      </section>

      {/* ── Bill entry form ── */}
      <section className="panel bill-entry-section">
        <div className="panel-heading">
          <div>
            <h2>Add Bill Entry</h2>
            <p>Fill in the details and click Save Bill to record it.</p>
          </div>
        </div>

        <form className="bill-entry-form" onSubmit={addEntry}>
          {/* Customer name input */}
          <label>
            Customer name
            <input
              onChange={(e) => updateForm('name', e.target.value)}
              placeholder="e.g. Mohan General Store"
              value={form.name}
            />
          </label>

          {/* Amount input */}
          <label>
            Amount (₹)
            <input
              min="1"
              onChange={(e) => updateForm('amount', e.target.value)}
              placeholder="0"
              type="number"
              value={form.amount}
            />
          </label>

          {/* Gets or Gives radio buttons */}
          <fieldset>
            <legend>This amount is</legend>
            <label className="choice">
              <input
                checked={form.type === 'gets'}
                onChange={() => updateForm('type', 'gets')}
                type="radio"
              />
              You will get
            </label>
            <label className="choice">
              <input
                checked={form.type === 'gives'}
                onChange={() => updateForm('type', 'gives')}
                type="radio"
              />
              You will give
            </label>
          </fieldset>

          <button className="primary-button" type="submit">Save Bill</button>
        </form>
      </section>

      {/* ── Entries list ── */}
      <section className="panel entries-section">
        <div className="panel-heading">
          <div>
            <h2>Your Khata Entries</h2>
            <p>All your bill entries are shown here. Saved in your browser.</p>
          </div>
          <span className="entries-count">{entries.length} total</span>
        </div>

        {/* If there are no entries yet */}
        {entries.length === 0 && (
          <p className="empty-message">No entries yet. Add your first bill above! 👆</p>
        )}

        {/* Loop through each entry and show a card */}
        <ul className="entries-list">
          {entries.map((entry) => (
            <li key={entry.id} className="entry-item">

              {/* Avatar circle with initials */}
              <div className={`entry-avatar avatar-${entry.color}`}>
                {entry.initials}
              </div>

              {/* Name and phone */}
              <div className="entry-info">
                <p className="entry-name">{entry.name}</p>
                <p className="entry-phone">{entry.phone}</p>
              </div>

              {/* Amount and type badge */}
              <div className="entry-right">
                <p className={`entry-amount ${entry.type === 'gets' ? 'amount-gets' : 'amount-gives'}`}>
                  {formatAmount(entry.amount)}
                </p>
                <span className={`entry-badge ${entry.type === 'gets' ? 'badge-gets' : 'badge-gives'}`}>
                  {entry.type === 'gets' ? '↑ Will get' : '↓ Will give'}
                </span>
              </div>

              {/* Delete button */}
              <button
                className="delete-button"
                onClick={() => deleteEntry(entry.id)}
                title="Delete this entry"
                type="button"
              >
                ✕
              </button>

            </li>
          ))}
        </ul>
      </section>

      {/* ── Toast notification ── */}
      {toast && <div className="toast" role="status">{toast}</div>}

    </main>
  )
}

export default Dashboard