import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Features from './Features';
import CTASection from './CTASection';
import './Home.css';

function Home() {
  const customersCount = useSelector((state) => state.customers.customersList.length);
  const transactionsCount = useSelector((state) => state.transactions.transactionsList.length);

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">SmartKhata AI &middot; Digital Bahi-Khata</span>
          <h1 className="hero-heading">Keep your khata clear, keep your mind clear.</h1>
          <p className="hero-subtitle">
            A modern, easy-to-use customer ledger & credit management platform designed for smart businesses.
          </p>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            background: 'rgba(255, 255, 255, 0.12)',
            padding: '8px 18px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            marginBottom: '28px',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <span>🟢 <strong>{customersCount}</strong> Registered Customers</span>
            <span>&bull;</span>
            <span>💳 <strong>{transactionsCount}</strong> Synced Transactions</span>
          </div>

          <div className="hero-actions">
            <Link to="/dashboard" className="btn-hero-primary">
              Open Dashboard ➔
            </Link>
            <Link to="/customers" className="btn-hero-secondary">
              Manage Customers
            </Link>
          </div>
        </div>
      </section>

      <Features />
      <CTASection />
    </div>
  );
}

export default Home;
