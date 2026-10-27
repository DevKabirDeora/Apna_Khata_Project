import { useSelector } from 'react-redux';
import PageHeader from '../dev/PageHeader';
import './Analytics.css';

function Analytics() {
  const customers = useSelector((state) => state.customers.customersList);
  const transactions = useSelector((state) => state.transactions.transactionsList);

  const topDebtors = [...customers]
    .filter((c) => c.type === 'gets')
    .sort((a, b) => b.balance - a.balance)
    .slice(0, 4);

  const totalCredit = transactions
    .filter((t) => t.type === 'gets')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const totalPayments = transactions
    .filter((t) => t.type === 'gives')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  return (
    <div className="analytics-page">
      <PageHeader
        eyebrow="Financial Reports"
        title="Business Analytics"
        subtitle="Visual insights on monthly credit flow, collections, and top debtors computed with Redux Toolkit."
      />

      <div className="analytics-grid">
        <div className="chart-card">
          <h3 style={{ marginBottom: '16px' }}>Monthly Credit vs Payment Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div style={{ padding: '16px', background: 'var(--green-soft)', borderRadius: '8px' }}>
              <p style={{ fontSize: '13px', color: 'var(--green-dark)', fontWeight: 600 }}>Total Credit Given</p>
              <h2 style={{ color: 'var(--green-dark)', marginTop: '4px' }}>₹{totalCredit.toLocaleString('en-IN')}</h2>
            </div>
            <div style={{ padding: '16px', background: 'var(--orange-soft)', borderRadius: '8px' }}>
              <p style={{ fontSize: '13px', color: 'var(--orange)', fontWeight: 600 }}>Total Payments Received</p>
              <h2 style={{ color: 'var(--orange)', marginTop: '4px' }}>₹{totalPayments.toLocaleString('en-IN')}</h2>
            </div>
          </div>
          <div className="chart-placeholder">
            <span style={{ fontSize: '32px' }}>📊</span>
            <p>Live Redux records: {transactions.length} Total Transactions &bull; {customers.length} Registered Customers</p>
          </div>
        </div>

        <div className="chart-card">
          <h3 style={{ marginBottom: '16px' }}>Top Debtors (Redux Live Data)</h3>
          {topDebtors.length === 0 ? (
            <p style={{ color: 'var(--muted)', fontSize: '14px', textAlign: 'center', padding: '20px' }}>
              No outstanding dues pending!
            </p>
          ) : (
            <ul className="entries-list">
              {topDebtors.map((c) => (
                <li key={c.id} className="entry-item">
                  <div className="entry-info">
                    <p className="entry-name">{c.name}</p>
                    <p className="entry-phone">{c.phone}</p>
                  </div>
                  <p className="amount-gets">₹{Number(c.balance).toLocaleString('en-IN')}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Analytics;
