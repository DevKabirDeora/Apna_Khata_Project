import { useState, useEffect } from 'react';
import './Settings.css';

/**
 * Settings Component (Parth's responsibility)
 * Handles Business Profile preferences, LocalStorage backup, and Theme toggling.
 */
function Settings() {
  const [theme, setTheme] = useState(() => localStorage.getItem('smartkhata-theme') || 'light');
  const [businessName, setBusinessName] = useState(() => localStorage.getItem('smartkhata-bizname') || 'My Kirana Store');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('smartkhata-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }

  function handleSaveBiz() {
    localStorage.setItem('smartkhata-bizname', businessName);
    alert('✅ Business name updated!');
  }

  return (
    <div className="settings-page">
      <div className="page-header-row">
        <div>
          <p className="eyebrow">Preferences</p>
          <h1 className="welcome-heading">App Settings</h1>
          <p className="subheading">Configure your business profile, theme, and data backups.</p>
        </div>
      </div>

      <div className="settings-section-card">
        <h3 style={{ marginBottom: '16px' }}>Business Profile</h3>
        <div className="setting-row">
          <div className="setting-meta">
            <h4>Shop / Business Name</h4>
            <p>Will be printed on all digital receipts and customer ledgers.</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              style={{
                height: '38px',
                padding: '0 12px',
                border: '1px solid var(--line)',
                borderRadius: '6px'
              }}
            />
            <button className="primary-button" style={{ minHeight: '38px' }} onClick={handleSaveBiz}>
              Save
            </button>
          </div>
        </div>
      </div>

      <div className="settings-section-card">
        <h3 style={{ marginBottom: '16px' }}>Appearance & Theme</h3>
        <div className="setting-row">
          <div className="setting-meta">
            <h4>Color Theme</h4>
            <p>Switch between Light mode and Dark mode (Context API demo).</p>
          </div>
          <button className="btn-toggle-theme" onClick={toggleTheme} type="button">
            {theme === 'light' ? '🌙 Switch to Dark' : '☀️ Switch to Light'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
