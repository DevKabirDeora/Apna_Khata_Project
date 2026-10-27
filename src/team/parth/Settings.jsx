import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useBusiness } from '../../context/BusinessContext';
import PageHeader from '../dev/PageHeader';
import './Settings.css';

function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { businessProfile, updateBusinessProfile } = useBusiness();

  const [shopName, setShopName] = useState(businessProfile.name);
  const [ownerName, setOwnerName] = useState(businessProfile.owner);
  const [phone, setPhone] = useState(businessProfile.phone);
  const [saveAlert, setSaveAlert] = useState(false);

  function handleSaveProfile(e) {
    e.preventDefault();
    updateBusinessProfile({
      name: shopName,
      owner: ownerName,
      phone: phone
    });
    setSaveAlert(true);
    setTimeout(() => setSaveAlert(false), 2500);
  }

  return (
    <div className="settings-page">
      <PageHeader
        eyebrow="Preferences"
        title="App Settings"
        subtitle="Manage global preferences using React Context API (Theme & Business Profile)."
      />

      {saveAlert && (
        <div style={{
          padding: '12px 16px',
          background: 'var(--green-soft)',
          color: 'var(--green-dark)',
          borderRadius: '8px',
          marginBottom: '20px',
          fontWeight: 600,
          border: '1px solid #bce1ce'
        }}>
          ✅ Business Profile saved!
        </div>
      )}

      <div className="settings-section-card">
        <h3 style={{ marginBottom: '16px' }}>Business Profile</h3>
        <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="setting-row">
            <div className="setting-meta">
              <h4>Shop / Business Name</h4>
              <p>Will be displayed in header, invoices, and ledgers.</p>
            </div>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              style={{
                height: '40px',
                padding: '0 12px',
                border: '1px solid var(--line)',
                borderRadius: '6px',
                width: '240px'
              }}
            />
          </div>

          <div className="setting-row">
            <div className="setting-meta">
              <h4>Owner Name</h4>
              <p>Used for personal greeting on Dashboard.</p>
            </div>
            <input
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              style={{
                height: '40px',
                padding: '0 12px',
                border: '1px solid var(--line)',
                borderRadius: '6px',
                width: '240px'
              }}
            />
          </div>

          <div className="setting-row">
            <div className="setting-meta">
              <h4>Contact Phone</h4>
              <p>Business phone number for reminders.</p>
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                height: '40px',
                padding: '0 12px',
                border: '1px solid var(--line)',
                borderRadius: '6px',
                width: '240px'
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button type="submit" className="primary-button" style={{ minHeight: '40px' }}>
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>

      <div className="settings-section-card">
        <h3 style={{ marginBottom: '16px' }}>Appearance</h3>
        <div className="setting-row">
          <div className="setting-meta">
            <h4>Color Theme</h4>
            <p>Current active theme: <strong style={{ textTransform: 'capitalize' }}>{theme} Mode</strong></p>
          </div>
          <button className="btn-toggle-theme" onClick={toggleTheme} type="button">
            {theme === 'light' ? '🌙 Switch to Dark Mode' : '☀️ Switch to Light Mode'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
