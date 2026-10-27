import { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'smartkhata-business-profile';

const defaultProfile = {
  name: 'My Kirana Store',
  owner: 'Dev Kabir',
  phone: '9876543210',
  currency: '₹',
  category: 'Retail & Grocery'
};

const BusinessContext = createContext();

export function BusinessProvider({ children }) {
  const [businessProfile, setBusinessProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(businessProfile));
  }, [businessProfile]);

  function updateBusinessProfile(newDetails) {
    setBusinessProfile((prev) => ({
      ...prev,
      ...newDetails
    }));
  }

  return (
    <BusinessContext.Provider value={{ businessProfile, updateBusinessProfile }}>
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return context;
}

export default BusinessContext;
