import './Reminders.css';

/**
 * Reminders Component (Sarthak's responsibility)
 * Displays overdue credits, upcoming collection reminders, and quick WhatsApp/SMS trigger actions.
 */
function Reminders() {
  const reminders = [
    { id: 1, customer: 'Mohan General Store', amount: 8400, dueDate: '20 Oct 2026', status: 'overdue' },
    { id: 2, customer: 'Sharma Kirana', amount: 3200, dueDate: '28 Oct 2026', status: 'upcoming' },
    { id: 3, customer: 'Gupta Traders', amount: 5100, dueDate: '15 Oct 2026', status: 'overdue' }
  ];

  return (
    <div className="reminders-page">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Payment Reminders</p>
          <h1 className="welcome-heading">Collection & Due Dates</h1>
          <p className="subheading">Track customer credit due dates and send timely friendly reminders.</p>
        </div>
      </div>

      <div className="panel" style={{ padding: '24px' }}>
        {reminders.map((r) => (
          <div key={r.id} className="reminder-card">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <strong style={{ fontSize: '15px' }}>{r.customer}</strong>
                <span className={`reminder-status ${r.status === 'overdue' ? 'status-overdue' : 'status-upcoming'}`}>
                  {r.status}
                </span>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '13px' }}>
                Due Date: {r.dueDate} &bull; Outstanding: <span style={{ color: 'var(--green)', fontWeight: 700 }}>₹{r.amount.toLocaleString('en-IN')}</span>
              </p>
            </div>
            <button
              className="btn-send-reminder"
              type="button"
              onClick={() => alert(`Reminder message generated for ${r.customer} for ₹${r.amount}!`)}
            >
              📲 Send Reminder
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reminders;
