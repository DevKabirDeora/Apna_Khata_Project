import Modal from '../dev/Modal';
import './CustomerLedger.css';

/**
 * CustomerLedger Component (Aditya's Component)
 * Kisi specific customer ka poora hisab-kitab, outstanding balance,
 * aur WhatsApp reminder button dikhata hai.
 */
function CustomerLedger({ customer, isOpen, onClose }) {
  if (!customer) return null;

  const isGets = customer.type === 'gets';

  // Demo entries for this customer's ledger
  const mockHistory = [
    { id: 101, date: '25 Oct 2026', desc: 'Opening Balance Entry', credit: isGets ? customer.balance : 0, debit: !isGets ? customer.balance : 0 },
    { id: 102, date: '22 Oct 2026', desc: 'Previous Bill Settlement', credit: 0, debit: 500 }
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Customer Ledger: ${customer.name}`}>
      <div className="ledger-modal-wrapper">
        <div className="ledger-customer-hero">
          <div className="ledger-customer-meta">
            <h4>{customer.name}</h4>
            <p>📞 {customer.phone}</p>
          </div>
          <div className="ledger-quick-actions">
            <button
              type="button"
              className="btn-ledger-action"
              onClick={() => alert(`Sending WhatsApp reminder to ${customer.name} for ₹${customer.balance}`)}
            >
              💬 WhatsApp
            </button>
            <button
              type="button"
              className="btn-ledger-action"
              onClick={() => alert(`Calling ${customer.name} at ${customer.phone}`)}
            >
              📞 Call
            </button>
          </div>
        </div>

        <div className={`ledger-balance-highlight ${isGets ? 'highlight-gets' : 'highlight-gives'}`}>
          <span className="ledger-balance-title">
            {isGets ? 'Net Receivable (You will get)' : 'Net Payable (You will give)'}
          </span>
          <span className="ledger-balance-num">
            ₹{Number(customer.balance || 0).toLocaleString('en-IN')}
          </span>
        </div>

        <div>
          <h4 style={{ marginBottom: '12px', fontSize: '14px', color: 'var(--ink)' }}>
            Recent Ledger Entries
          </h4>
          <table className="ledger-entries-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Particulars</th>
                <th style={{ textAlign: 'right' }}>Credit (₹)</th>
                <th style={{ textAlign: 'right' }}>Debit (₹)</th>
              </tr>
            </thead>
            <tbody>
              {mockHistory.map((row) => (
                <tr key={row.id}>
                  <td>{row.date}</td>
                  <td>{row.desc}</td>
                  <td style={{ textAlign: 'right', color: 'var(--green)', fontWeight: 600 }}>
                    {row.credit > 0 ? `₹${row.credit.toLocaleString('en-IN')}` : '-'}
                  </td>
                  <td style={{ textAlign: 'right', color: 'var(--orange)', fontWeight: 600 }}>
                    {row.debit > 0 ? `₹${row.debit.toLocaleString('en-IN')}` : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Modal>
  );
}

export default CustomerLedger;
