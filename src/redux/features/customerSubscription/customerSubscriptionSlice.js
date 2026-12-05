
import { createSlice } from "@reduxjs/toolkit";

import {
    createCustomerSubscription,
    createCustomerPaymentOrder,
    verifyCustomerPayment,
    fetchCustomerPaymentHistory,
    fetchCustomerSubscriptions,
    deleteCustomerSubscription,
} from "./customerSubscriptionThunk";

// ======================================
// INITIAL STATE
// ======================================

const initialState = {
    // Checkout
    subscription: null,
    payment: null,
    razorpayOrder: null,
    verifiedPayment: null,

    // All subscriptions
    subscriptions: [],
    totalSubscriptions: 0,
    subscriptionsLoading: false,
    subscriptionsError: null,

    // Payment history
    paymentHistory: [],
    totalPayments: 0,
    paymentHistoryLoading: false,
    paymentHistoryError: null,

    // Checkout loading
    subscriptionLoading: false,
    paymentOrderLoading: false,
    paymentVerificationLoading: false,

    // Checkout errors
    subscriptionError: null,
    paymentOrderError: null,
    paymentVerificationError: null,

    // General success message
    successMessage: null,

    // Delete subscription
    deleteSubscriptionLoading: false,
    deleteSubscriptionError: null,
    deleteSubscriptionSuccess: null,
};

// ======================================
// CUSTOMER SUBSCRIPTION SLICE
// ======================================

const customerSubscriptionSlice = createSlice({
    name: "customerSubscription",

    initialState,

    reducers: {
        clearSubscriptionErrors: (state) => {
            state.subscriptionError = null;
            state.paymentOrderError = null;
            state.paymentVerificationError = null;
            state.paymentHistoryError = null;
            state.subscriptionsError = null;
            state.deleteSubscriptionError = null;
        },

        clearSubscriptionMessage: (state) => {
            state.successMessage = null;
            state.deleteSubscriptionSuccess = null;
        },

        clearCustomerSubscription: () => ({
            ...initialState,
        }),
    },

    extraReducers: (builder) => {

        // ======================================
        // 1. CREATE SUBSCRIPTION
        // ======================================

        builder
            .addCase(createCustomerSubscription.pending, (state) => {
                state.subscriptionLoading = true;
                state.subscriptionError = null;
                state.successMessage = null;
            })

            .addCase(createCustomerSubscription.fulfilled, (state, action) => {
                state.subscriptionLoading = false;

                state.subscription =
                    action.payload?.data?.subscription || null;

                state.successMessage =
                    action.payload?.message ||
                    "Subscription created successfully.";
            })

            .addCase(createCustomerSubscription.rejected, (state, action) => {
                state.subscriptionLoading = false;
                state.subscriptionError = action.payload;
            });

        // ======================================
        // 2. CREATE PAYMENT ORDER
        // ======================================

        builder
            .addCase(createCustomerPaymentOrder.pending, (state) => {
                state.paymentOrderLoading = true;
                state.paymentOrderError = null;
            })

            .addCase(createCustomerPaymentOrder.fulfilled, (state, action) => {
                state.paymentOrderLoading = false;

                const response = action.payload?.data;

                state.payment = response?.payment || null;
                state.razorpayOrder = response?.razorpay || null;

                state.successMessage =
                    action.payload?.message ||
                    "Payment order created successfully.";
            })

            .addCase(createCustomerPaymentOrder.rejected, (state, action) => {
                state.paymentOrderLoading = false;
                state.paymentOrderError = action.payload;
            });

        // ======================================
        // 3. VERIFY PAYMENT
        // ======================================

        builder
            .addCase(verifyCustomerPayment.pending, (state) => {
                state.paymentVerificationLoading = true;
                state.paymentVerificationError = null;
            })

            .addCase(verifyCustomerPayment.fulfilled, (state, action) => {
                state.paymentVerificationLoading = false;

                const response = action.payload?.data;

                state.verifiedPayment = response?.payment || null;

                if (response?.payment) {
                    state.payment = response.payment;
                }

                if (response?.subscription) {
                    state.subscription = response.subscription;
                }

                state.successMessage =
                    action.payload?.message ||
                    "Payment verified successfully.";
            })

            .addCase(verifyCustomerPayment.rejected, (state, action) => {
                state.paymentVerificationLoading = false;
                state.paymentVerificationError = action.payload;
            });

        // ======================================
        // 4. FETCH PAYMENT HISTORY
        // ======================================

        builder
            .addCase(fetchCustomerPaymentHistory.pending, (state) => {
                state.paymentHistoryLoading = true;
                state.paymentHistoryError = null;
            })

            .addCase(fetchCustomerPaymentHistory.fulfilled, (state, action) => {
                state.paymentHistoryLoading = false;

                state.paymentHistory =
                    action.payload?.payments || [];

                state.totalPayments =
                    action.payload?.totalPayments || 0;
            })

            .addCase(fetchCustomerPaymentHistory.rejected, (state, action) => {
                state.paymentHistoryLoading = false;
                state.paymentHistoryError = action.payload;
            });

        // ======================================
        // 5. FETCH ALL CUSTOMER SUBSCRIPTIONS
        // ======================================

        builder
            .addCase(fetchCustomerSubscriptions.pending, (state) => {
                state.subscriptionsLoading = true;
                state.subscriptionsError = null;
            })

            .addCase(fetchCustomerSubscriptions.fulfilled, (state, action) => {
                state.subscriptionsLoading = false;

                state.subscriptions =
                    action.payload?.subscriptions || [];

                state.totalSubscriptions =
                    action.payload?.totalSubscriptions || 0;
            })

            .addCase(fetchCustomerSubscriptions.rejected, (state, action) => {
                state.subscriptionsLoading = false;
                state.subscriptionsError = action.payload;
            });

        // ======================================
        // 6. DELETE CUSTOMER SUBSCRIPTION
        // ======================================

        builder
            .addCase(deleteCustomerSubscription.pending, (state) => {
                state.deleteSubscriptionLoading = true;
                state.deleteSubscriptionError = null;
                state.deleteSubscriptionSuccess = null;
            })

            .addCase(deleteCustomerSubscription.fulfilled, (state, action) => {
                state.deleteSubscriptionLoading = false;

                const deletedSubscriptionId =
                    action.payload?.data?.subscriptionId;

                if (deletedSubscriptionId) {
                    const previousLength = state.subscriptions.length;

                    state.subscriptions = state.subscriptions.filter(
                        (item) => item._id !== deletedSubscriptionId
                    );

                    if (state.subscriptions.length < previousLength) {
                        state.totalSubscriptions = Math.max(
                            0,
                            state.totalSubscriptions - 1
                        );
                    }
                }

                state.deleteSubscriptionSuccess =
                    action.payload?.message ||
                    "Subscription deleted successfully.";
            })

            .addCase(deleteCustomerSubscription.rejected, (state, action) => {
                state.deleteSubscriptionLoading = false;
                state.deleteSubscriptionError =
                    action.payload || "Unable to delete subscription.";
            });
    },
});

// ======================================
// EXPORT ACTIONS
// ======================================

export const {
    clearSubscriptionErrors,
    clearSubscriptionMessage,
    clearCustomerSubscription,
} = customerSubscriptionSlice.actions;

// ======================================
// EXPORT REDUCER
// ======================================

export default customerSubscriptionSlice.reducer;
