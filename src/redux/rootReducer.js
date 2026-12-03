import { combineReducers } from "@reduxjs/toolkit";

// Admin Auth
import authReducer from "./features/auth/authSlice";

// Customer Auth
import customerAuthReducer from "./features/customerAuth/customerAuthSlice";

// Package
import packageReducer from "./features/package/packageSlice";

const rootReducer = combineReducers({
    auth: authReducer,
    customerAuth: customerAuthReducer,
    package: packageReducer
});

export default rootReducer;