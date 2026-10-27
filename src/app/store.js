import { configureStore } from '@reduxjs/toolkit';
import customersReducer from '../features/customersSlice';
import transactionsReducer from '../features/transactionsSlice';

export const store = configureStore({
  reducer: {
    customers: customersReducer,
    transactions: transactionsReducer
  }
});

export default store;
