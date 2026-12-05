
import { createSlice } from "@reduxjs/toolkit";

import {
    fetchAdminCustomers,
    fetchAdminCustomerDetails,
    updateAdminCustomer
} from "./adminCustomerThunk";

const initialState = {
    customers: [],
    selectedCustomer: null,

    subscriptionHistory: [],
    paymentHistory: [],

    statistics: {
        totalCustomers: 0,
        activeCustomers: 0,
        inactiveCustomers: 0,
        blockedCustomers: 0,
        pendingCustomers: 0,
        suspendedCustomers: 0
    },

    pagination: {
        currentPage: 1,
        limit: 10,
        totalCustomers: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPrevPage: false
    },

    loading: false,
    detailsLoading: false,
    updateLoading: false,

    error: null,
    detailsError: null,
    updateError: null,

    successMessage: null
};

const adminCustomerSlice = createSlice({
    name: "adminCustomer",
    initialState,

    reducers: {
        clearCustomerErrors: (state) => {
            state.error = null;
            state.detailsError = null;
            state.updateError = null;
        },

        clearCustomerSuccess: (state) => {
            state.successMessage = null;
        },

        clearSelectedCustomer: (state) => {
            state.selectedCustomer = null;
            state.subscriptionHistory = [];
            state.paymentHistory = [];
            state.detailsError = null;
        },

        resetAdminCustomer: () => ({ ...initialState })
    },

    extraReducers: (builder) => {
        builder

            // FETCH ALL CUSTOMERS
            .addCase(fetchAdminCustomers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchAdminCustomers.fulfilled, (state, action) => {
                state.loading = false;

                state.customers = action.payload?.customers || [];

                state.statistics = {
                    ...initialState.statistics,
                    ...(action.payload?.statistics || {})
                };

                state.pagination = {
                    ...initialState.pagination,
                    ...(action.payload?.pagination || {})
                };

                state.error = null;
            })

            .addCase(fetchAdminCustomers.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.payload || "Unable to fetch customers.";
            })

            // FETCH CUSTOMER DETAILS + HISTORIES
            .addCase(fetchAdminCustomerDetails.pending, (state) => {
                state.detailsLoading = true;
                state.detailsError = null;

                state.selectedCustomer = null;
                state.subscriptionHistory = [];
                state.paymentHistory = [];
            })

            .addCase(fetchAdminCustomerDetails.fulfilled, (state, action) => {
                state.detailsLoading = false;

                state.selectedCustomer = action.payload?.customer || null;
                state.subscriptionHistory =
                    action.payload?.subscriptionHistory || [];
                state.paymentHistory =
                    action.payload?.paymentHistory || [];

                state.detailsError = null;
            })

            .addCase(fetchAdminCustomerDetails.rejected, (state, action) => {
                state.detailsLoading = false;
                state.detailsError =
                    action.payload || "Unable to fetch customer details.";
            })

            // UPDATE CUSTOMER DETAILS
            .addCase(updateAdminCustomer.pending, (state) => {
                state.updateLoading = true;
                state.updateError = null;
                state.successMessage = null;
            })

            .addCase(updateAdminCustomer.fulfilled, (state, action) => {
                state.updateLoading = false;

                const updatedCustomer = action.payload?.customer;

                if (updatedCustomer) {
                    const customerId = updatedCustomer._id;

                    state.customers = state.customers.map((customer) =>
                        customer._id === customerId
                            ? updatedCustomer
                            : customer
                    );

                    if (state.selectedCustomer?._id === customerId) {
                        state.selectedCustomer = updatedCustomer;
                    }
                }

                state.successMessage =
                    action.payload?.message ||
                    "Customer details updated successfully.";

                state.updateError = null;
            })

            .addCase(updateAdminCustomer.rejected, (state, action) => {
                state.updateLoading = false;
                state.updateError =
                    action.payload || "Unable to update customer.";
            });
    }
});

export const {
    clearCustomerErrors,
    clearCustomerSuccess,
    clearSelectedCustomer,
    resetAdminCustomer
} = adminCustomerSlice.actions;

export default adminCustomerSlice.reducer;
