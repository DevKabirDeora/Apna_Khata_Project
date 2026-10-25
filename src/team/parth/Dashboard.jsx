import { useEffect, useState } from 'react';
import './Dashboard.css';

const ENTRIES_KEY = 'apna-khata-entries';

const defaultEntries = [
  { id: 1, name: 'Customer One',   phone: '98XXXX0001', amount: 8400, type: 'gets',  initials: 'CO', color: 'blue'   },
  { id: 2, name: 'Local Store',    phone: '97XXXX0002', amount: 3250, type: 'gives', initials: 'LS', color: 'orange' },
  { id: 3, name: 'Customer Two',   phone: '99XXXX0003', amount: 2100, type: 'gets',  initials: 'CT', color: 'purple' },
  { id: 4, name: 'Customer Three', phone: '96XXXX0004', amount: 1750, type: 'gives', initials: 'CT', color: 'green'  },
];

function loadEntries() {
  try {
    const saved = localStorage.getItem(ENTRIES_KEY);
    return saved ? JSON.parse(saved) : defaultEntries;
  } catch {
    return defaultEntries;
  }
}

function saveEntries(entries) {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
}

function getInitials(name) {
  return name
    .trim()
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function formatAmount(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function getTodayString() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5  && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

const colors = ['blue', 'orange', 'purple', 'green', 'red'];

/**
 * Dashboard Component (Parth's responsibility)
 * Main summary cards, balance calculations, quick bill entry form, and recent entries list.
 * Exact original UI preserved!
 */
function Dashboard({ userName }) {
  const [entries, setEntries] = useState(loadEntries);
  const [form, setForm] = useState({ name: '', amount: '', type: 'gets' });
  const [toast, setToast] = useState('');
  const [nextId, setNextId] = useState(() => {
    const saved = loadEntries();
    return saved.length > 0 ? Math.max(...saved.map((e) => e.id)) + 1 : 1;
  });

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  function addEntry(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.amount) return;

    const newEntry = {
      id: nextId,
      name: form.name.trim(),
      phone: 'New customer',
      amount: Number(form.amount),
      type: form.type,
      initials: getInitials(form.name),
      color: colors[nextId % colors.length],
    };

    setEntries((current) => [newEntry, ...current]);
    setNextId((n) => n + 1);
    setForm({ name: '', amount: '', type: 'gets' });
    setToast('✅ Entry added to your khata!');
    setTimeout(() => setToast(''), 2500);
  }

  function deleteEntry(id) {
    setEntries((current) => current.filter((entry) => entry.id !== id));
    setToast('🗑️ Entry removed.');
    setTimeout(() => setToast(''), 2000);
  }

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  const totalGets  = entries.filter((e) => e.type === 'gets').reduce((sum, e) => sum + e.amount, 0);
  const totalGives = entries.filter((e) => e.type === 'gives').reduce((sum, e) => sum + e.amount, 0);
  const netBalance = totalGets - totalGives;

  const greeting = getGreeting();
  const welcomeHeading = userName
    ? `${greeting}, ${userName}!`
    : `${greeting}!`;

  return (
    <main className="dashboard-shell">
      {/* Welcome Row */}
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{getTodayString()}</p>
          <h1 className="welcome-heading">{welcomeHeading}</h1>
          <p className="subheading">Here is what is happening with your khata today.</p>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="summary-grid" aria-label="Account summary">
        <article className="summary-card balance-card">
          <div className="card-label">
            <span className="card-icon">&#x2194;</span> Net balance
          </div>
          <p className="card-amount">{formatAmount(Math.abs(netBalance))}</p>
          <p className="card-note">{netBalance >= 0 ? 'You will receive' : 'You will pay'}</p>
        </article>

        <article className="summary-card">
          <div className="card-label">
            <span className="card-icon green-icon">&#x2191;</span> You will get
          </div>
          <p className="card-amount">{formatAmount(totalGets)}</p>
          <p className="card-note">{entries.filter((e) => e.type === 'gets').length} entries</p>
        </article>

        <article className="summary-card">
          <div className="card-label">
            <span className="card-icon orange-icon">&#x2193;</span> You will give
          </div>
          <p className="card-amount">{formatAmount(totalGives)}</p>
          <p className="card-note">{entries.filter((e) => e.type === 'gives').length} entries</p>
        </article>
      </section>

      {/* Quick Add Bill Entry Panel */}
      <section className="panel bill-entry-section">
        <div className="panel-heading">
          <div>
            <h2>Add Bill Entry</h2>
            <p>Fill in the details and click Save Bill to record it.</p>
          </div>
        </div>

        <form className="bill-entry-form" onSubmit={addEntry}>
          <label>
            Customer name
            <input
              onChange={(e) => updateForm('name', e.target.value)}
              placeholder="e.g. Mohan General Store"
              value={form.name}
            />
          </label>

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

      {/* Entries Section */}
      <section className="panel entries-section">
        <div className="panel-heading">
          <div>
            <h2>Your Khata Entries</h2>
            <p>All your bill entries are shown here. Saved in your browser.</p>
          </div>
          <span className="entries-count">{entries.length} total</span>
        </div>

        {entries.length === 0 && (
          <p className="empty-message">No entries yet. Add your first bill above! 👆</p>
        )}

        <ul className="entries-list">
          {entries.map((entry) => (
            <li key={entry.id} className="entry-item">
              <div className={`entry-avatar avatar-${entry.color}`}>
                {entry.initials}
              </div>

              <div className="entry-info">
                <p className="entry-name">{entry.name}</p>
                <p className="entry-phone">{entry.phone}</p>
              </div>

              <div className="entry-right">
                <p className={`entry-amount ${entry.type === 'gets' ? 'amount-gets' : 'amount-gives'}`}>
                  {formatAmount(entry.amount)}
                </p>
                <span className={`entry-badge ${entry.type === 'gets' ? 'badge-gets' : 'badge-gives'}`}>
                  {entry.type === 'gets' ? '↑ Will get' : '↓ Will give'}
                </span>
              </div>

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

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}

export default Dashboard;
