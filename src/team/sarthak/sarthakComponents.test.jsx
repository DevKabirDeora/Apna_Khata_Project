import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import customersReducer from '../../features/customersSlice';
import transactionsReducer from '../../features/transactionsSlice';
import Transactions from './Transactions';
import Reminders from './Reminders';

function createTestStore(customers, transactions) {
  return configureStore({
    reducer: {
      customers: customersReducer,
      transactions: transactionsReducer
    },
    preloadedState: {
      customers: { customersList: customers, status: 'idle' },
      transactions: { transactionsList: transactions, status: 'idle' }
    }
  });
}

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

describe('Sarthak - transactions and reminders', () => {
  it('filters and deletes transaction records', () => {
    const store = createTestStore([], [
      { id: 1, name: 'Credit Customer', amount: 500, type: 'gets', initials: 'CC', date: '12 Dec 2026' },
      { id: 2, name: 'Payment Customer', amount: 300, type: 'gives', initials: 'PC', date: '11 Dec 2026' }
    ]);
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    render(
      <Provider store={store}>
        <Transactions />
      </Provider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Payment Received/i }));
    expect(screen.queryByText('Credit Customer')).not.toBeInTheDocument();
    expect(screen.getByText('Payment Customer')).toBeInTheDocument();

    fireEvent.click(screen.getByTitle('Delete this transaction'));
    expect(store.getState().transactions.transactionsList).toHaveLength(1);
  });

  it('shows only customers with outstanding dues and sends a reminder', () => {
    const store = createTestStore([
      { id: 1, name: 'Aman Sharma', phone: '9876543210', balance: 900, type: 'gets' },
      { id: 2, name: 'Paid Customer', phone: '9999999999', balance: 0, type: 'gets' }
    ], []);
    vi.spyOn(window, 'alert').mockImplementation(() => {});

    render(
      <Provider store={store}>
        <Reminders />
      </Provider>
    );

    expect(screen.getByText('Aman Sharma')).toBeInTheDocument();
    expect(screen.queryByText('Paid Customer')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Send Reminder/i }));
    expect(window.alert).toHaveBeenCalledWith(
      expect.stringContaining('Aman Sharma')
    );
  });
});
