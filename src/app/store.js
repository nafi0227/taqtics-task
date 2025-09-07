import { configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import complaintFormReducer from '../features/complaintFormSlice';

// Persist configuration
const persistConfig = {
  key: 'root',
  version: 1,
  storage,
  // You can blacklist certain parts of state that you don't want to persist
  // blacklist: ['someTemporaryData'],
  
  // Or whitelist only specific parts of state you want to persist
  // whitelist: ['complaintForm'],
};

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, complaintFormReducer);

export const store = configureStore({
  reducer: {
    complaintForm: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Create the persistor
export const persistor = persistStore(store);

export default store;