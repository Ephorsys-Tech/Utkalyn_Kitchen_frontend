import { combineReducers } from "@reduxjs/toolkit";

// Admin Auth
import authReducer from "./features/auth/authSlice";

// Customer Auth
import customerAuthReducer from "./features/customerAuth/customerAuthSlice";

// Package
import packageReducer from "./features/package/packageSlice";

// mealPlanReducer
import mealPlanReducer from './features/mealPlan/mealPlanSlice'

const rootReducer = combineReducers({
    auth: authReducer,
    customerAuth: customerAuthReducer,
    package: packageReducer,
    mealPlan: mealPlanReducer
});

export default rootReducer;