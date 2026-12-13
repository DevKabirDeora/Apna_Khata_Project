import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import PageHeader from '../dev/PageHeader';
import './Analytics.css';

function Analytics() {
  const customers = useSelector((state) => state.customers.customersList);
  const transactions = useSelector((state) => state.transactions.transactionsList);
  const [exchange, setExchange] = useState(null);
  const [exchangeStatus, setExchangeStatus] = useState('loading');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadExchangeRates() {
      setExchangeStatus('loading');
      try {
        const response = await fetch('https://api.frankfurter.app/latest?from=INR&to=USD,EUR', {
          signal: controller.signal
        });
        if (!response.ok) throw new Error('Could not load exchange rates');
        const data = await response.json();
        setExchange(data.rates);
        setExchangeStatus('success');
      } catch (error) {
        if (error.name !== 'AbortError') setExchangeStatus('error');
      }
    }

    loadExchangeRates();
    return () => controller.abort();
  }, [retryCount]);

  const totals = useMemo(() => ({
    credit: transactions.filter((t) => t.type === 'gets').reduce((sum, t) => sum + Number(t.amount || 0), 0),
    payment: transactions.filter((t) => t.type === 'gives').reduce((sum, t) => sum + Number(t.amount || 0), 0)
  }), [transactions]);

  const topDebtors = useMemo(() => [...customers]
    .filter((c) => c.type === 'gets')
    .sort((a, b) => b.balance - a.balance)
    .slice(0, 4), [customers]);

  const chartData = [
    { name: 'Credit / Payment', credit: totals.credit, payment: totals.payment }
  ];

  return (
    <div className="analytics-page">
      <PageHeader
        eyebrow="Financial Reports"
        title="Business Analytics"
        subtitle="Live ledger totals, top debtors, and current reference exchange rates."
      />

      <div className="analytics-grid">
        <div className="chart-card">
          <h3 style={{ marginBottom: '16px' }}>Credit vs Payment Summary</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div style={{ padding: '16px', background: 'var(--green-soft)', borderRadius: '8px' }}>
              <p style={{ fontSize: '13px', color: 'var(--green-dark)', fontWeight: 600 }}>Total Credit Given</p>
              <h2 style={{ color: 'var(--green-dark)', marginTop: '4px' }}>₹{totals.credit.toLocaleString('en-IN')}</h2>
            </div>
            <div style={{ padding: '16px', background: 'var(--orange-soft)', borderRadius: '8px' }}>
              <p style={{ fontSize: '13px', color: 'var(--orange)', fontWeight: 600 }}>Total Payments Received</p>
              <h2 style={{ color: 'var(--orange)', marginTop: '4px' }}>₹{totals.payment.toLocaleString('en-IN')}</h2>
            </div>
          </div>

          {transactions.length === 0 ? (
            <p className="empty-message">No transaction data to chart yet.</p>
          ) : (
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
                  <Legend />
                  <Bar dataKey="credit" fill="#237a55" name="Credit given" />
                  <Bar dataKey="payment" fill="#c87535" name="Payments received" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="chart-card">
          <h3 style={{ marginBottom: '16px' }}>Top Debtors</h3>
          {topDebtors.length === 0 ? (
            <p className="empty-message">No outstanding dues pending.</p>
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

          <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--line)' }}>
            <h3 style={{ marginBottom: '8px' }}>Reference Exchange Rates</h3>
            {exchangeStatus === 'loading' && <p className="entry-phone">Loading live rates...</p>}
            {exchangeStatus === 'error' && (
              <div>
                <p className="auth-error" role="alert">Could not load exchange rates.</p>
                <button className="btn-secondary" type="button" onClick={() => setRetryCount((value) => value + 1)}>
                  Try again
                </button>
              </div>
            )}
            {exchangeStatus === 'success' && exchange && (
              <p className="entry-phone">
                1 INR = {exchange.USD?.toFixed(4)} USD &bull; {exchange.EUR?.toFixed(4)} EUR
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
