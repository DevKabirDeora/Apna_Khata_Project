import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteTransaction } from '../../features/transactionsSlice';
import PageHeader from '../dev/PageHeader';
import EmptyState from '../dev/EmptyState';
import './Transactions.css';

function Transactions() {
  const transactions = useSelector((state) => state.transactions.transactionsList);
  const dispatch = useDispatch();

  const [filter, setFilter] = useState('all');

  function handleDelete(id) {
    if (window.confirm('Delete this transaction record?')) {
      dispatch(deleteTransaction(id));
    }
  }

  const filtered = transactions.filter((t) => {
    if (filter === 'gets') return t.type === 'gets';
    if (filter === 'gives') return t.type === 'gives';
    return true;
  });

  return (
    <div className="transactions-page">
      <PageHeader
        eyebrow="Financial Activity"
        title="All Transactions"
        subtitle="Complete audit log of credits given and payments received powered by Redux Toolkit."
      />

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
        {filtered.length === 0 ? (
          <EmptyState
            icon="💳"
            title="No transactions found"
            message="No transactions recorded in this filter category yet."
          />
        ) : (
          <ul className="entries-list">
            {filtered.map((t) => (
              <li key={t.id} className="entry-item">
                <div className={`entry-avatar avatar-${t.color || 'blue'}`}>
                  {t.initials || (t.name || t.customer || 'TX').slice(0, 2).toUpperCase()}
                </div>

                <div className="entry-info">
                  <p className="entry-name">{t.name || t.customer}</p>
                  <p className="entry-phone">{t.date} &bull; {t.note || t.phone || 'Bill Entry'}</p>
                </div>

                <div className="entry-right">
                  <p className={`entry-amount ${t.type === 'gets' ? 'amount-gets' : 'amount-gives'}`}>
                    ₹{Number(t.amount).toLocaleString('en-IN')}
                  </p>
                  <span className={`entry-badge ${t.type === 'gets' ? 'badge-gets' : 'badge-gives'}`}>
                    {t.type === 'gets' ? '↑ Credit Given' : '↓ Payment Made'}
                  </span>
                </div>

                <button
                  className="delete-button"
                  onClick={() => handleDelete(t.id)}
                  title="Delete this transaction"
                  type="button"
                  style={{ marginLeft: '12px' }}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Transactions;