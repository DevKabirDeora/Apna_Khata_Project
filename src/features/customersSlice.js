import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'apna-khata-customers-data';

const initialCustomers = [
  { id: 1, name: 'Mohan General Store', phone: '9876543210', balance: 8400, type: 'gets', color: 'blue', initials: 'MG' },
  { id: 2, name: 'Local Store', phone: '9712345678', balance: 3250, type: 'gives', color: 'orange', initials: 'LS' },
  { id: 3, name: 'Customer Two', phone: '9988776655', balance: 2100, type: 'gets', color: 'purple', initials: 'CT' },
  { id: 4, name: 'Sharma Kirana', phone: '9655443322', balance: 1750, type: 'gives', color: 'green', initials: 'SK' }
];

function loadSavedCustomers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialCustomers;
  } catch {
    return initialCustomers;
  }
}

function saveCustomers(customers) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
  } catch (err) {
    console.error('Failed to save customers to localStorage', err);
  }
}

const customersSlice = createSlice({
  name: 'customers',
  initialState: {
    customersList: loadSavedCustomers(),
    status: 'idle'
  },
  reducers: {
    addCustomer: (state, action) => {
      const colors = ['blue', 'orange', 'purple', 'green', 'red'];
      const newCustomer = {
        ...action.payload,
        id: action.payload.id || Date.now(),
        color: colors[state.customersList.length % colors.length],
        initials: action.payload.name
          .trim()
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase()
      };
      state.customersList.unshift(newCustomer);
      saveCustomers(state.customersList);
    },

    deleteCustomer: (state, action) => {
      const idToDelete = action.payload;
      state.customersList = state.customersList.filter((c) => c.id !== idToDelete);
      saveCustomers(state.customersList);
    },

    updateCustomerBalance: (state, action) => {
      const { customerName, amount, type } = action.payload;
      const customer = state.customersList.find(
        (c) => c.name.toLowerCase() === customerName.toLowerCase()
      );
      if (customer) {
        if (type === 'gets') {
          customer.balance += Number(amount);
        } else {
          customer.balance -= Number(amount);
          if (customer.balance < 0) {
            customer.balance = Math.abs(customer.balance);
            customer.type = customer.type === 'gets' ? 'gives' : 'gets';
          }
        }
        saveCustomers(state.customersList);
      }
    }
  }
});

export const { addCustomer, deleteCustomer, updateCustomerBalance } = customersSlice.actions;
export default customersSlice.reducer;
