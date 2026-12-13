import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import CustomerForm from './CustomerForm';
import CustomerSearch from './CustomerSearch';

beforeEach(() => localStorage.clear());

describe('Aditya - customer components', () => {
  it('validates the customer form before submission', () => {
    render(
      <CustomerForm
        isOpen={true}
        onClose={vi.fn()}
        onAddCustomer={vi.fn()}
      />
    );

    fireEvent.change(screen.getByPlaceholderText('e.g. 9876543210'), {
      target: { value: '123' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save Customer' }));

    expect(screen.getByText('Please enter a customer name.')).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('e.g. Rahul Sharma'), {
      target: { value: 'Rahul Sharma' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save Customer' }));

    expect(screen.getByText('Phone number must contain exactly 10 digits.')).toBeInTheDocument();
  });

  it('submits valid customer details', () => {
    const onAddCustomer = vi.fn();
    const onClose = vi.fn();

    render(
      <CustomerForm
        isOpen={true}
        onClose={onClose}
        onAddCustomer={onAddCustomer}
      />
    );

    fireEvent.change(screen.getByPlaceholderText('e.g. Rahul Sharma'), {
      target: { value: 'Rahul Sharma' }
    });
    fireEvent.change(screen.getByPlaceholderText('e.g. 9876543210'), {
      target: { value: '9876543210' }
    });
    fireEvent.change(screen.getByPlaceholderText('0'), {
      target: { value: '750' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save Customer' }));

    expect(onAddCustomer).toHaveBeenCalledWith({
      name: 'Rahul Sharma',
      phone: '9876543210',
      balance: 750,
      type: 'gets'
    });
    expect(onClose).toHaveBeenCalled();
  });

  it('passes search text and filter changes to callbacks', () => {
    const onSearchChange = vi.fn();
    const onFilterChange = vi.fn();

    render(
      <CustomerSearch
        searchTerm=""
        onSearchChange={onSearchChange}
        activeFilter="all"
        onFilterChange={onFilterChange}
        totalCount={4}
      />
    );

    fireEvent.change(screen.getByPlaceholderText(/Search customer/i), {
      target: { value: 'Mohan' }
    });
    fireEvent.click(screen.getByRole('button', { name: /You Will Get/i }));

    expect(onSearchChange).toHaveBeenCalledWith('Mohan');
    expect(onFilterChange).toHaveBeenCalledWith('gets');
  });
});
