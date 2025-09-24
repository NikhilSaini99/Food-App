import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import foodReducer from './foodSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    food: foodReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST']
      }
    })
})

export default store