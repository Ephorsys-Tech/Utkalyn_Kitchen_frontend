
import { configureStore } from '@reduxjs/toolkit'

import {
    persistStore,
    persistReducer
} from 'redux-persist'

import storageModule from 'redux-persist/lib/storage'

import rootReducer from './rootReducer'

// Handle Vite module interop
const storage = storageModule?.default || storageModule

// Redux Persist configuration
const persistConfig = {
    key: 'root',
    storage,

    // Never persist authentication state
    blacklist: ['auth', 'customerAuth']
}

// Persisted reducer
const persistedReducer = persistReducer(
    persistConfig,
    rootReducer
)

// Configure Redux Store
export const store = configureStore({
    reducer: persistedReducer,

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false
        })
})

// Redux Persist
export const persistor = persistStore(store)
