import { beforeEach, describe, expect, it } from 'vitest';
import reducer, { addTransaction, deleteTransaction } from '../../features/transactionsSlice';

beforeEach(() => localStorage.clear());

describe('transactionsSlice', () => {
  it('adds a transaction with an id, date, and initials', () => {
    const state = reducer(
      { transactionsList: [], status: 'idle' },
      addTransaction({
        name: 'Aman Sharma',
        amount: 750,
        type: 'gets',
        date: '12 Dec 2026'
      })
    );

    expect(state.transactionsList[0]).toMatchObject({
      name: 'Aman Sharma',
      amount: 750,
      type: 'gets',
      date: '12 Dec 2026',
      initials: 'AS'
    });
  });

  it('deletes a transaction by id', () => {
    const state = reducer(
      { transactionsList: [{ id: 9, name: 'Test' }], status: 'idle' },
      deleteTransaction(9)
    );

    expect(state.transactionsList).toHaveLength(0);
  });
});
