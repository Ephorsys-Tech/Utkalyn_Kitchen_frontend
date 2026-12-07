
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

// ======================================
// HELPER: ERROR MESSAGE
// ======================================

const getErrorMessage = (error, fallback) => {
    return (
        error.response?.data?.message ||
        error.message ||
        fallback
    );
};

// ======================================
// 1. CREATE CUSTOMER SUBSCRIPTION
// ======================================

export const createCustomerSubscription = createAsyncThunk(
    "customerSubscription/createCustomerSubscription",
    async (subscriptionData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/subscriptions",
                subscriptionData,
                { withCredentials: true }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Unable to create subscription.")
            );
        }
    }
);

// ======================================
// 2. CREATE RAZORPAY PAYMENT ORDER
// ======================================

export const createCustomerPaymentOrder = createAsyncThunk(
    "customerSubscription/createCustomerPaymentOrder",
    async (checkoutData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/payments/create-order",
                checkoutData,
                { withCredentials: true }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Unable to create payment order.")
            );
        }
    }
);

// ======================================
// 3. VERIFY CUSTOMER PAYMENT
// ======================================

export const verifyCustomerPayment = createAsyncThunk(
    "customerSubscription/verifyCustomerPayment",
    async (paymentData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/payments/verify",
                paymentData,
                { withCredentials: true }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Payment verification failed.")
            );
        }
    }
);

// ======================================
// 4. FETCH CUSTOMER PAYMENT HISTORY
// ======================================

export const fetchCustomerPaymentHistory = createAsyncThunk(
    "customerSubscription/fetchCustomerPaymentHistory",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get(
                "/customer/payments/history",
                { withCredentials: true }
            );

            return response.data.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Failed to fetch payment history.")
            );
        }
    }
);

// ======================================
// 5. FETCH ALL CUSTOMER SUBSCRIPTIONS
// ======================================

export const fetchCustomerSubscriptions = createAsyncThunk(
    "customerSubscription/fetchCustomerSubscriptions",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get(
                "/customer/subscriptions",
                { withCredentials: true }
            );

            return response.data.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Failed to fetch customer subscriptions."
                )
            );
        }
    }
);

// ======================================
// 6. DELETE CUSTOMER SUBSCRIPTION
// EXISTING FUNCTIONALITY RETAINED
// ======================================

export const deleteCustomerSubscription = createAsyncThunk(
    "customerSubscription/deleteCustomerSubscription",
    async (subscriptionId, { rejectWithValue }) => {
        try {
            const response = await api.delete(
                `/customer/subscriptions/${subscriptionId}`,
                { withCredentials: true }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Unable to delete subscription."
                )
            );
        }
    }
);

// ======================================
// 7. FETCH CUSTOMER SUBSCRIPTION REQUESTS
// NEW API
// ======================================

export const fetchCustomerSubscriptionRequests = createAsyncThunk(
    "customerSubscription/fetchCustomerSubscriptionRequests",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get(
                "/customer/subscription-requests",
                { withCredentials: true }
            );

            return response.data?.data || {
                totalRequests: 0,
                requests: [],
            };
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Failed to fetch subscription requests."
                )
            );
        }
    }
);
