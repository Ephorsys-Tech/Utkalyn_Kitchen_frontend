
import { combineReducers } from "@reduxjs/toolkit";

// ======================================
// ADMIN AUTH REDUCER
// ======================================

import authReducer from "./features/auth/authSlice";

// ======================================
// CUSTOMER AUTH REDUCER
// ======================================

import customerAuthReducer from "./features/customerAuth/customerAuthSlice";

// ======================================
// ROOT REDUCER
// ======================================

const rootReducer = combineReducers({
    auth: authReducer,
    customerAuth: customerAuthReducer,
});

export default rootReducer;
