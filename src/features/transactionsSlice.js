import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'apna-khata-entries';

const initialTransactions = [
  { id: 1, name: 'Customer One',   phone: '98XXXX0001', amount: 8400, type: 'gets',  initials: 'CO', color: 'blue',   date: '25 Oct 2026', note: 'Goods on credit' },
  { id: 2, name: 'Local Store',    phone: '97XXXX0002', amount: 3250, type: 'gives', initials: 'LS', color: 'orange', date: '24 Oct 2026', note: 'Supplier payment' },
  { id: 3, name: 'Customer Two',   phone: '99XXXX0003', amount: 2100, type: 'gets',  initials: 'CT', color: 'purple', date: '23 Oct 2026', note: 'Grocery bill' },
  { id: 4, name: 'Customer Three', phone: '96XXXX0004', amount: 1750, type: 'gives', initials: 'CT', color: 'green',  date: '22 Oct 2026', note: 'Store restocking' }
];

function loadSavedTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialTransactions;
  } catch {
    return initialTransactions;
  }
}

function saveTransactions(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (err) {
    console.error('Failed to save transactions to localStorage', err);
  }
}

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState: {
    transactionsList: loadSavedTransactions(),
    status: 'idle'
  },
  reducers: {
    addTransaction: (state, action) => {
      const colors = ['blue', 'orange', 'purple', 'green', 'red'];
      const newEntry = {
        ...action.payload,
        id: action.payload.id || Date.now(),
        color: colors[state.transactionsList.length % colors.length],
        date: action.payload.date || new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        initials: action.payload.name
          .trim()
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase()
      };
      state.transactionsList.unshift(newEntry);
      saveTransactions(state.transactionsList);
    },

    deleteTransaction: (state, action) => {
      const idToDelete = action.payload;
      state.transactionsList = state.transactionsList.filter((item) => item.id !== idToDelete);
      saveTransactions(state.transactionsList);
    }
  }
});

export const { addTransaction, deleteTransaction } = transactionsSlice.actions;
export default transactionsSlice.reducer;
