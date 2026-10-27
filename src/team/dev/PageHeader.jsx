import './PageHeader.css';

function PageHeader({ eyebrow, title, subtitle, actionLabel, onAction }) {
  return (
    <div className="page-header-row">
      <div className="header-text-block">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="welcome-heading">{title}</h1>
        {subtitle && <p className="subheading">{subtitle}</p>}
      </div>

      {actionLabel && onAction && (
        <button className="primary-button" onClick={onAction} type="button">
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default PageHeader;
