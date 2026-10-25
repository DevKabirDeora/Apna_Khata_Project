import { useState, useEffect } from 'react';
import PageHeader from '../dev/PageHeader';
import EmptyState from '../dev/EmptyState';
import CustomerSearch from './CustomerSearch';
import CustomerCard from './CustomerCard';
import CustomerForm from './CustomerForm';
import CustomerLedger from './CustomerLedger';
import './Customers.css';

const CUSTOMERS_STORAGE_KEY = 'apna-khata-customers-data';

const initialDefaultCustomers = [
  { id: 1, name: 'Mohan General Store', phone: '9876543210', balance: 8400, type: 'gets', color: 'blue' },
  { id: 2, name: 'Local Store', phone: '9712345678', balance: 3250, type: 'gives', color: 'orange' },
  { id: 3, name: 'Customer Two', phone: '9988776655', balance: 2100, type: 'gets', color: 'purple' },
  { id: 4, name: 'Sharma Kirana', phone: '9655443322', balance: 1750, type: 'gives', color: 'green' }
];

function loadSavedCustomers() {
  try {
    const data = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
    return data ? JSON.parse(data) : initialDefaultCustomers;
  } catch {
    return initialDefaultCustomers;
  }
}

/**
 * Customers Container Component (Aditya's responsibility)
 * Coordinates CustomerSearch, CustomerCard, CustomerForm, and CustomerLedger.
 * Uses Dev's PageHeader and EmptyState.
 */
function Customers() {
  const [customers, setCustomers] = useState(loadSavedCustomers);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  useEffect(() => {
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
  }, [customers]);

  function handleAddCustomer(newCust) {
    const colors = ['blue', 'orange', 'purple', 'green', 'red'];
    const newEntry = {
      ...newCust,
      id: Date.now(),
      color: colors[customers.length % colors.length],
      initials: newCust.name
        .trim()
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    };
    setCustomers((prev) => [newEntry, ...prev]);
  }

  function handleDeleteCustomer(id) {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
      if (selectedCustomer?.id === id) {
        setSelectedCustomer(null);
      }
    }
  }

  // Search and Filter logic
  const filteredCustomers = customers.filter((cust) => {
    const matchesSearch =
      cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cust.phone.includes(searchTerm);

    if (!matchesSearch) return false;
    if (activeFilter === 'gets') return cust.type === 'gets';
    if (activeFilter === 'gives') return cust.type === 'gives';
    return true;
  });

  // Calculate live totals
  const totalReceivable = customers
    .filter((c) => c.type === 'gets')
    .reduce((sum, c) => sum + Number(c.balance || 0), 0);

  const totalPayable = customers
    .filter((c) => c.type === 'gives')
    .reduce((sum, c) => sum + Number(c.balance || 0), 0);

  return (
    <div className="customers-page">
      {/* Dev's PageHeader Component */}
      <PageHeader
        eyebrow="Customer Management"
        title="Customer Directory"
        subtitle="Manage customer khata records, view individual statements, and track balances."
        actionLabel="+ Add New Customer"
        onAction={() => setIsAddModalOpen(true)}
      />

      {/* Summary Metric Cards */}
      <div className="customer-stats-bar">
        <div className="customer-stat-card">
          <p className="stat-title">Total Customers</p>
          <p className="stat-value">{customers.length}</p>
        </div>
        <div className="customer-stat-card stat-gets">
          <p className="stat-title">Total You Will Get (उधार)</p>
          <p className="stat-value" style={{ color: 'var(--green)' }}>
            ₹{totalReceivable.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="customer-stat-card stat-gives">
          <p className="stat-title">Total You Will Give (जमा)</p>
          <p className="stat-value" style={{ color: 'var(--orange)' }}>
            ₹{totalPayable.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Customer List Panel */}
      <div className="customer-list-panel">
        {/* Aditya's CustomerSearch Component */}
        <CustomerSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          totalCount={customers.length}
        />

        {/* Customer Cards or Dev's EmptyState */}
        {filteredCustomers.length === 0 ? (
          <EmptyState
            icon="👥"
            title="No customers found"
            message={
              searchTerm
                ? `No customer matching "${searchTerm}". Try a different name or phone.`
                : 'You have not added any customer in this category yet.'
            }
            actionLabel="+ Add First Customer"
            onAction={() => setIsAddModalOpen(true)}
          />
        ) : (
          <div className="customer-cards-container">
            {filteredCustomers.map((cust) => (
              <CustomerCard
                key={cust.id}
                customer={cust}
                onSelect={(customer) => setSelectedCustomer(customer)}
                onDelete={handleDeleteCustomer}
              />
            ))}
          </div>
        )}
      </div>

      {/* Aditya's CustomerForm Modal */}
      <CustomerForm
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddCustomer={handleAddCustomer}
      />

      {/* Aditya's CustomerLedger Modal */}
      <CustomerLedger
        isOpen={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        customer={selectedCustomer}
      />
    </div>
  );
}

export default Customers;
