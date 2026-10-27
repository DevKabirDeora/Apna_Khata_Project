import { useSelector } from 'react-redux';
import PageHeader from '../dev/PageHeader';
import EmptyState from '../dev/EmptyState';
import './Reminders.css';

function Reminders() {
  const customers = useSelector((state) => state.customers.customersList);
  const duesList = customers.filter((c) => c.type === 'gets' && Number(c.balance) > 0);

  return (
    <div className="reminders-page">
      <PageHeader
        eyebrow="Payment Reminders"
        title="Collection & Due Dates"
        subtitle="Track outstanding credits and send payment reminders powered by Redux data."
      />

      <div className="panel" style={{ padding: '24px' }}>
        {duesList.length === 0 ? (
          <EmptyState
            icon="🎉"
            title="All cleared!"
            message="No overdue credits or pending dues at the moment."
          />
        ) : (
          duesList.map((c, index) => (
            <div key={c.id} className="reminder-card">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <strong style={{ fontSize: '15px' }}>{c.name}</strong>
                  <span className={`reminder-status ${index % 2 === 0 ? 'status-overdue' : 'status-upcoming'}`}>
                    {index % 2 === 0 ? 'Overdue' : 'Due Soon'}
                  </span>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '13px' }}>
                  Phone: {c.phone} &bull; Outstanding: <span style={{ color: 'var(--green)', fontWeight: 700 }}>₹{Number(c.balance).toLocaleString('en-IN')}</span>
                </p>
              </div>
              <button
                className="btn-send-reminder"
                type="button"
                onClick={() => alert(`📲 WhatsApp Reminder sent to ${c.name} (${c.phone}) for ₹${c.balance}!`)}
              >
                📲 Send Reminder
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Reminders;
