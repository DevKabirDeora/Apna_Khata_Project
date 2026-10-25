import { Link } from 'react-router-dom';
import './CTASection.css';

/**
 * CTASection Component (Dev's Component)
 * Landing page ke bottom par high-conversion Call To Action banner.
 */
function CTASection({ title, description, buttonText = 'Get Started Free', buttonLink = '/dashboard' }) {
  return (
    <section className="cta-banner-wrapper">
      <div className="cta-banner-copy">
        <h2>{title || 'Ready to simplify your business finances?'}</h2>
        <p>
          {description ||
            'Start tracking entries in seconds. No complicated ledger setup, full LocalStorage persistence, and complete real-time balance calculations.'}
        </p>
      </div>
      <Link to={buttonLink} className="primary-button" style={{ minHeight: '44px', whiteSpace: 'nowrap' }}>
        {buttonText} ➔
      </Link>
    </section>
  );
}

export default CTASection;
