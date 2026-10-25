import './Analytics.css';

/**
 * Analytics Component (Parth's responsibility)
 * Displays visual cashflow trends, credit-vs-payment ratio, and financial insights.
 */
function Analytics() {
  return (
    <div className="analytics-page">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Financial Reports</p>
          <h1 className="welcome-heading">Business Analytics</h1>
          <p className="subheading">Visual insights on monthly credit flow, collections, and top debtors.</p>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="chart-card">
          <h3 style={{ marginBottom: '16px' }}>Monthly Credit vs Payment Flow</h3>
          <div className="chart-placeholder">
            <span style={{ fontSize: '32px' }}>📊</span>
            <p>Cashflow graph & Recharts visualization ready for Phase 7</p>
          </div>
        </div>

        <div className="chart-card">
          <h3 style={{ marginBottom: '16px' }}>Top Debtors (Dues)</h3>
          <ul className="entries-list">
            <li className="entry-item">
              <div className="entry-info">
                <p className="entry-name">Mohan General Store</p>
                <p className="entry-phone">62% of total credit</p>
              </div>
              <p className="amount-gets">₹8,400</p>
            </li>
            <li className="entry-item">
              <div className="entry-info">
                <p className="entry-name">Gupta Traders</p>
                <p className="entry-phone">38% of total credit</p>
              </div>
              <p className="amount-gets">₹5,100</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
