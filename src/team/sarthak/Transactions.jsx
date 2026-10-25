import { useState } from 'react';
import './Transactions.css';

/**
 * Transactions Component (Sarthak's responsibility)
 * Full transaction history with filter by 'All', 'Gave Credit', 'Received Payment'.
 */
function Transactions() {
  const [filter, setFilter] = useState('all');

  const transactions = [
    { id: 1, customer: 'Mohan General Store', amount: 8400, type: 'gets', date: '25 Oct 2026', note: 'Goods on credit' },
    { id: 2, customer: 'Local Store', amount: 3250, type: 'gives', date: '24 Oct 2026', note: 'Supplier payment' },
    { id: 3, customer: 'Customer Two', amount: 2100, type: 'gets', date: '23 Oct 2026', note: 'Grocery bill' },
    { id: 4, customer: 'Customer Three', amount: 1750, type: 'gives', date: '22 Oct 2026', note: 'Inventory restocking' }
  ];

  const filtered = transactions.filter(t => {
    if (filter === 'gets') return t.type === 'gets';
    if (filter === 'gives') return t.type === 'gives';
    return true;
  });

  return (
    <div className="transactions-page">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Financial Activity</p>
          <h1 className="welcome-heading">All Transactions</h1>
          <p className="subheading">Complete audit log of credits given and payments received.</p>
        </div>
      </div>

      <div className="filters-bar">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
          type="button"
        >
          All Entries ({transactions.length})
        </button>
        <button
          className={`filter-btn ${filter === 'gets' ? 'active' : ''}`}
          onClick={() => setFilter('gets')}
          type="button"
        >
          Credit Given (You Will Get)
        </button>
        <button
          className={`filter-btn ${filter === 'gives' ? 'active' : ''}`}
          onClick={() => setFilter('gives')}
          type="button"
        >
          Payment Received (You Will Give)
        </button>
      </div>

      <div className="panel" style={{ padding: '24px' }}>
        <ul className="entries-list">
          {filtered.map((t) => (
            <li key={t.id} className="entry-item">
              <div className="entry-info">
                <p className="entry-name">{t.customer}</p>
                <p className="entry-phone">{t.date} &bull; {t.note}</p>
              </div>
              <div className="entry-right">
                <p className={`entry-amount ${t.type === 'gets' ? 'amount-gets' : 'amount-gives'}`}>
                  ₹{t.amount.toLocaleString('en-IN')}
                </p>
                <span className={`entry-badge ${t.type === 'gets' ? 'badge-gets' : 'badge-gives'}`}>
                  {t.type === 'gets' ? '↑ Credit Given' : '↓ Payment Made'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Transactions;
