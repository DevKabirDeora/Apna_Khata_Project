import { Link } from 'react-router-dom';
import Features from './Features';
import CTASection from './CTASection';
import './Home.css';

/**
 * Home Component (Dev's Landing Page)
 * Uses modular child components: Features and CTASection.
 * Exact original green theme and Khatabook look preserved!
 */
function Home() {
  return (
    <div className="home-container">
      {/* Hero Banner Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">SmartKhata AI &middot; Digital Bahi-Khata</span>
          <h1 className="hero-heading">Keep your khata clear, keep your mind clear.</h1>
          <p className="hero-subtitle">
            A modern, easy-to-use customer ledger & credit management platform designed for smart businesses.
          </p>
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

      {/* Dev's Child Component: Features Grid */}
      <Features />

      {/* Dev's Child Component: Call To Action Banner */}
      <CTASection />
    </div>
  );
}

export default Home;
