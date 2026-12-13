import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { beforeEach, describe, expect, it } from 'vitest';
import customersReducer from '../../features/customersSlice';
import transactionsReducer from '../../features/transactionsSlice';
import { ThemeProvider } from '../../context/ThemeContext';
import { BusinessProvider } from '../../context/BusinessContext';
import Dashboard from './Dashboard';
import Settings from './Settings';

function createTestStore() {
  return configureStore({
    reducer: {
      customers: customersReducer,
      transactions: transactionsReducer
    }
  });
}

function renderWithProviders(ui) {
  return render(
    <Provider store={createTestStore()}>
      <ThemeProvider>
        <BusinessProvider>{ui}</BusinessProvider>
      </ThemeProvider>
    </Provider>
  );
}

beforeEach(() => localStorage.clear());

describe('Parth - dashboard and settings', () => {
  it('shows validation for an invalid dashboard entry', () => {
    renderWithProviders(<Dashboard userName="Aman" />);
    fireEvent.click(screen.getByRole('button', { name: 'Save Bill' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a customer name.');
  });

  it('adds a valid dashboard entry', () => {
    renderWithProviders(<Dashboard userName="Aman" />);

    fireEvent.change(screen.getByPlaceholderText('e.g. Mohan General Store'), {
      target: { value: 'Test Customer' }
    });
    fireEvent.change(screen.getByPlaceholderText('0'), {
      target: { value: '500' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save Bill' }));

    expect(screen.getByText('Test Customer')).toBeInTheDocument();
    expect(screen.getByText(/Entry added to your khata!/)).toBeInTheDocument();
  });

  it('updates the business profile and switches theme', () => {
    renderWithProviders(<Settings />);

    const shopInput = screen.getByDisplayValue('My Kirana Store');
    fireEvent.change(shopInput, { target: { value: 'New Shop' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Profile Changes' }));

    expect(screen.getByText(/Business Profile saved!/)).toBeInTheDocument();
    expect(localStorage.getItem('smartkhata-business-profile')).toContain('New Shop');

    fireEvent.click(screen.getByRole('button', { name: /Switch to Dark Mode/i }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
