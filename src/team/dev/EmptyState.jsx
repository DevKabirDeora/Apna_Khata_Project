import './EmptyState.css';

function EmptyState({ icon = '📋', title = 'No records found', message = 'There is nothing here yet.', actionLabel, onAction }) {
  return (
    <div className="empty-state-card">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-message">{message}</p>
      {actionLabel && onAction && (
        <button className="primary-button" onClick={onAction} type="button">
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
