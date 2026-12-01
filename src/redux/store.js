
import { configureStore } from "@reduxjs/toolkit";

import {
    persistStore,
    persistReducer,
} from "redux-persist";

// ======================================
// REDUX PERSIST STORAGE
// ======================================

import storageModule from "redux-persist/lib/storage";

// Handle Vite module interop
const storage = storageModule?.default || storageModule;

// ======================================
// ROOT REDUCER
// ======================================

import rootReducer from "./rootReducer";

// ======================================
// REDUX PERSIST CONFIGURATION
// ======================================

const persistConfig = {
    key: "root",
    storage,
    whitelist: ["auth", "customerAuth"],
};

// ======================================
// PERSISTED REDUCER
// ======================================

const persistedReducer = persistReducer(
    persistConfig,
    rootReducer
);

// ======================================
// CONFIGURE STORE
// ======================================

export const store = configureStore({
    reducer: persistedReducer,

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

// ======================================
// PERSISTOR
// ======================================

export const persistor = persistStore(store);
