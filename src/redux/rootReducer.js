
import { combineReducers } from "@reduxjs/toolkit";

// Admin Auth
import authReducer from "./features/auth/authSlice";

// Admin Customer Management
import adminCustomerReducer from "./features/adminCustomer/adminCustomerSlice";

// Admin Dashboard
import adminDashboardReducer from "./features/adminDashboard/adminDashboardSlice";

// Admin Today's Meals
import adminTodayMealsReducer from "./features/adminTodayMeals/adminTodayMealsSlice";

// Customer Auth
import customerAuthReducer from "./features/customerAuth/customerAuthSlice";

// Package
import packageReducer from "./features/package/packageSlice";

// Meal Plan
import mealPlanReducer from "./features/mealPlan/mealPlanSlice";

// Customer Subscription & Payment
import customerSubscriptionReducer from "./features/customerSubscription/customerSubscriptionSlice";

import adminSubscriptionRequestReducer from
    "./features/adminSubscriptionRequest/adminSubscriptionRequestSlice";

const rootReducer = combineReducers({
    auth: authReducer,
    adminCustomer: adminCustomerReducer,
    adminDashboard: adminDashboardReducer,
    adminTodayMeals: adminTodayMealsReducer,
    customerAuth: customerAuthReducer,
    package: packageReducer,
    mealPlan: mealPlanReducer,
    customerSubscription: customerSubscriptionReducer,
    adminSubscriptionRequest: adminSubscriptionRequestReducer,
});

export default rootReducer;
