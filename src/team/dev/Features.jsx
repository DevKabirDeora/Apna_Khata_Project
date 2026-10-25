import './Features.css';

/**
 * Features Component (Dev's Component)
 * Landing page ke 4 core feature cards render karta hai.
 */
function Features() {
  const featuresList = [
    {
      icon: '👥',
      title: 'Customer Ledger',
      desc: 'Track individual customer accounts, contact details, and balance history easily.'
    },
    {
      icon: '⇄',
      title: 'Credit & Debit Records',
      desc: 'Record You Will Give (उधार) and You Will Get (जमा) with instant calculation.'
    },
    {
      icon: '⏰',
      title: 'Payment Reminders',
      desc: 'Never miss overdue credits. Generate reminders and download printable digital receipts.'
    },
    {
      icon: '📊',
      title: 'Smart Analytics',
      desc: 'Visual monthly trends, top customer dues, and financial summary cards.'
    }
  ];

  return (
    <section className="features-container">
      <div className="features-grid-layout">
        {featuresList.map((feat, idx) => (
          <div key={idx} className="feature-box">
            <div className="feature-badge-icon">{feat.icon}</div>
            <h3 className="feature-heading-text">{feat.title}</h3>
            <p className="feature-body-text">{feat.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
