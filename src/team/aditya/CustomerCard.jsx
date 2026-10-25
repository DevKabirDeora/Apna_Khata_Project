import './CustomerCard.css';

/**
 * CustomerCard Component (Aditya's Component)
 * Single customer card display with balance, initials avatar and click-to-view-ledger.
 */
function CustomerCard({ customer, onSelect, onDelete }) {
  const isGets = customer.type === 'gets';
  const colorClass = customer.color || 'blue';

  return (
    <div
      className="customer-card-item"
      onClick={() => onSelect(customer)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onSelect(customer); }}
    >
      <div className={`customer-card-avatar avatar-${colorClass}`}>
        {customer.initials || customer.name.slice(0, 2).toUpperCase()}
      </div>

      <div className="customer-card-details">
        <h4 className="customer-card-name">{customer.name}</h4>
        <p className="customer-card-phone">📞 {customer.phone}</p>
      </div>

      <div className="customer-card-balance">
        <p className={`customer-card-amount ${isGets ? 'amount-gets' : 'amount-gives'}`}>
          ₹{Number(customer.balance || 0).toLocaleString('en-IN')}
        </p>
        <span className={`entry-badge ${isGets ? 'badge-gets' : 'badge-gives'}`}>
          {isGets ? '↑ Will get' : '↓ Will give'}
        </span>
      </div>

      <div className="customer-card-actions">
        <button
          className="btn-icon-subtle"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(customer.id);
          }}
          type="button"
          title="Delete Customer"
          aria-label="Delete Customer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default CustomerCard;
