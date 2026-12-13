import { useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTransaction, deleteTransaction } from '../../features/transactionsSlice';
import { updateCustomerBalance } from '../../features/customersSlice';
import { useBusiness } from '../../context/BusinessContext';
import './Dashboard.css';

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

function Dashboard({ userName }) {
  const entries = useSelector((state) => state.transactions.transactionsList);
  const dispatch = useDispatch();

  const { businessProfile } = useBusiness();

  const [form, setForm] = useState({ name: '', amount: '', type: 'gets' });
  const [toast, setToast] = useState('');
  const [formError, setFormError] = useState('');

  function addEntry(event) {
    event.preventDefault();
    setFormError('');

    if (!form.name.trim()) {
      setFormError('Please enter a customer name.');
      return;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      setFormError('Amount must be greater than zero.');
      return;
    }

    const newEntry = {
      name: form.name.trim(),
      phone: 'Walk-in Customer',
      amount: Number(form.amount),
      type: form.type
    };

    dispatch(addTransaction(newEntry));

    dispatch(updateCustomerBalance({
      customerName: form.name.trim(),
      amount: Number(form.amount),
      type: form.type
    }));

    setForm({ name: '', amount: '', type: 'gets' });
    setToast('✅ Entry added to your khata!');
    setTimeout(() => setToast(''), 2500);
  }

  function deleteEntry(id) {
    dispatch(deleteTransaction(id));
    setToast('🗑️ Entry removed.');
    setTimeout(() => setToast(''), 2000);
  }

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  const totals = useMemo(() => {
    const totalGets = entries.filter((e) => e.type === 'gets').reduce((sum, e) => sum + Number(e.amount), 0);
    const totalGives = entries.filter((e) => e.type === 'gives').reduce((sum, e) => sum + Number(e.amount), 0);
    return { totalGets, totalGives, netBalance: totalGets - totalGives };
  }, [entries]);
  const { totalGets, totalGives, netBalance } = totals;

  const greeting = getGreeting();
  const displayName = userName || businessProfile.owner || 'Shopkeeper';
  const welcomeHeading = `${greeting}, ${displayName}!`;

  return (
    <main className="dashboard-shell">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">{businessProfile.name} &bull; {getTodayString()}</p>
          <h1 className="welcome-heading">{welcomeHeading}</h1>
          <p className="subheading">Here is your live business balance.</p>
        </div>
      </section>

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

      <section className="panel bill-entry-section">
        <div className="panel-heading">
          <div>
            <h2>Add Bill Entry</h2>
            <p>Fill in details and click Save Bill.</p>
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

          {formError && (
            <p className="auth-error" role="alert" style={{ alignSelf: 'center', margin: 0 }}>
              {formError}
            </p>
          )}

          <button className="primary-button" type="submit">Save Bill</button>
        </form>
      </section>

      <section className="panel entries-section">
        <div className="panel-heading">
          <div>
            <h2>Your Khata Entries</h2>
            <p>All active bill entries are synced across pages.</p>
          </div>
          <span className="entries-count">{entries.length} total</span>
        </div>

        {entries.length === 0 && (
          <p className="empty-message">No entries yet. Add your first bill above! 👆</p>
        )}

        <ul className="entries-list">
          {entries.map((entry) => (
            <li key={entry.id} className="entry-item">
              <div className={`entry-avatar avatar-${entry.color || 'blue'}`}>
                {entry.initials || (entry.name || 'CK').slice(0, 2).toUpperCase()}
              </div>

              <div className="entry-info">
                <p className="entry-name">{entry.name}</p>
                <p className="entry-phone">{entry.phone || entry.date || 'Khata Customer'}</p>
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
