import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addCustomer, deleteCustomer } from '../../features/customersSlice';

import PageHeader from '../dev/PageHeader';
import EmptyState from '../dev/EmptyState';
import CustomerSearch from './CustomerSearch';
import CustomerCard from './CustomerCard';
import CustomerForm from './CustomerForm';
import CustomerLedger from './CustomerLedger';
import './Customers.css';

function Customers() {
  const customers = useSelector((state) => state.customers.customersList);
  const dispatch = useDispatch();
  const { customerId } = useParams();

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const routeCustomer = customerId
    ? customers.find((item) => String(item.id) === customerId) || null
    : null;
  const ledgerCustomer = selectedCustomer || routeCustomer;

  function handleAddCustomer(newCust) {
    dispatch(addCustomer(newCust));
  }

  function handleDeleteCustomer(id) {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      dispatch(deleteCustomer(id));
      if (selectedCustomer?.id === id) {
        setSelectedCustomer(null);
      }
    }
  }

  const filteredCustomers = customers.filter((cust) => {
    const matchesSearch =
      cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cust.phone.includes(searchTerm);

    if (!matchesSearch) return false;
    if (activeFilter === 'gets') return cust.type === 'gets';
    if (activeFilter === 'gives') return cust.type === 'gives';
    return true;
  });

  const totalReceivable = customers
    .filter((c) => c.type === 'gets')
    .reduce((sum, c) => sum + Number(c.balance || 0), 0);

  const totalPayable = customers
    .filter((c) => c.type === 'gives')
    .reduce((sum, c) => sum + Number(c.balance || 0), 0);

  return (
    <div className="customers-page">
      <PageHeader
        eyebrow="Customer Management"
        title="Customer Directory"
        subtitle="Manage customer khata records, view individual statements, and track balances with Redux Toolkit."
        actionLabel="+ Add New Customer"
        onAction={() => setIsAddModalOpen(true)}
      />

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

      <div className="customer-list-panel">
        <CustomerSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          totalCount={customers.length}
        />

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

      <CustomerForm
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddCustomer={handleAddCustomer}
      />

      <CustomerLedger
        isOpen={Boolean(ledgerCustomer)}
        onClose={() => setSelectedCustomer(null)}
        customer={ledgerCustomer}
      />
    </div>
  );
}

export default Customers;
