import './Footer.css';

/**
 * Footer Component (Dev's responsibility)
 * Ye component simple, clean footer dikhata hai project ke niche.
 */
function Footer() {
  return (
    <footer className="site-footer">
      <span>SmartKhata AI &middot; Apna Khata</span>
      <span>Simple records. Better business. Made for CSE FEE-II.</span>
      <div className="footer-links">
        <a href="#privacy">Privacy</a>
        <a href="#help">Help & Support</a>
      </div>
    </footer>
  );
}

export default Footer;
