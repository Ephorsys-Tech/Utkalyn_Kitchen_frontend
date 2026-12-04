
import { combineReducers } from "@reduxjs/toolkit";

// Admin Auth
import authReducer from "./features/auth/authSlice";

// Customer Auth
import customerAuthReducer from "./features/customerAuth/customerAuthSlice";

// Package
import packageReducer from "./features/package/packageSlice";

// Meal Plan
import mealPlanReducer from "./features/mealPlan/mealPlanSlice";

// Customer Subscription & Payment
import customerSubscriptionReducer from "./features/customerSubscription/customerSubscriptionSlice";

const rootReducer = combineReducers({
    auth: authReducer,
    customerAuth: customerAuthReducer,
    package: packageReducer,
    mealPlan: mealPlanReducer,
    customerSubscription: customerSubscriptionReducer,
});

export default rootReducer;
