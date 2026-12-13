import { describe, expect, it } from 'vitest';
import reducer, { addCustomer, deleteCustomer } from '../../features/customersSlice';

describe('customersSlice', () => {
  it('adds a customer with an id and initials', () => {
    const state = reducer(
      { customersList: [], status: 'idle' },
      addCustomer({ name: 'Aman Sharma', phone: '9876543210', balance: 500, type: 'gets' })
    );

    expect(state.customersList[0].name).toBe('Aman Sharma');
    expect(state.customersList[0].initials).toBe('AS');
  });

  it('deletes a customer by id', () => {
    const state = reducer(
      { customersList: [{ id: 7, name: 'Test Customer' }], status: 'idle' },
      deleteCustomer(7)
    );

    expect(state.customersList).toHaveLength(0);
  });
});