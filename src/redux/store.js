
import { configureStore } from "@reduxjs/toolkit";

import {
    persistStore,
    persistReducer
} from "redux-persist";

import storageModule from "redux-persist/lib/storage";

import rootReducer from "./rootReducer";

// ======================================
// HANDLE VITE MODULE INTEROP
// ======================================

const storage = storageModule?.default || storageModule;

// ======================================
// REDUX PERSIST CONFIGURATION
// ======================================

const persistConfig = {
    key: "root",
    storage,

    // Never persist authentication state
    blacklist: [
        "auth",
        "customerAuth"
    ]
};

// ======================================
// PERSISTED REDUCER
// ======================================

const persistedReducer = persistReducer(
    persistConfig,
    rootReducer
);

// ======================================
// CONFIGURE REDUX STORE
// ======================================

export const store = configureStore({
    reducer: persistedReducer,

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false
        })
});

// ======================================
// REDUX PERSIST
// ======================================

export const persistor = persistStore(store);
