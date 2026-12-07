
import { createSlice } from "@reduxjs/toolkit";

import {
    fetchAdminSubscriptionRequests,
    fetchAdminSubscriptionRequestDetails,
    contactSubscriptionCustomer,
    verifySubscriptionRequest,
    updateSubscriptionDelivery,
    approveSubscriptionRequest,
    suggestSubscriptionAlternative,
    rejectSubscriptionRequest,
    sendSubscriptionPaymentRequest,
} from "./adminSubscriptionRequestThunk";

const initialState = {
    requests: [],
    selectedRequest: null,

    totalRequests: 0,
    statusCounts: {},

    currentPage: 1,
    totalPages: 1,
    limit: 10,

    loading: false,
    detailsLoading: false,
    actionLoading: false,

    error: null,
    detailsError: null,
    actionError: null,

    successMessage: null,
};

const getRequestFromResponse = (payload) => {
    return (
        payload?.request ||
        payload?.subscriptionRequest ||
        payload
    );
};

const updateRequestInState = (state, updatedRequest) => {
    if (!updatedRequest?._id) return;

    const index = state.requests.findIndex(
        (item) => item._id === updatedRequest._id
    );

    if (index !== -1) {
        state.requests[index] = {
            ...state.requests[index],
            ...updatedRequest,
        };
    }

    if (state.selectedRequest?._id === updatedRequest._id) {
        state.selectedRequest = {
            ...state.selectedRequest,
            ...updatedRequest,
        };
    }
};

const slice = createSlice({
    name: "adminSubscriptionRequest",
    initialState,

    reducers: {
        clearSubscriptionRequestErrors: (state) => {
            state.error = null;
            state.detailsError = null;
            state.actionError = null;
        },

        clearSubscriptionRequestMessage: (state) => {
            state.successMessage = null;
        },

        clearSelectedSubscriptionRequest: (state) => {
            state.selectedRequest = null;
            state.detailsError = null;
        },
    },

    extraReducers: (builder) => {
        // Fetch all requests
        builder
            .addCase(fetchAdminSubscriptionRequests.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAdminSubscriptionRequests.fulfilled, (state, action) => {
                state.loading = false;

                const payload = action.payload || {};

                state.requests = Array.isArray(payload)
                    ? payload
                    : payload.requests || [];

                state.totalRequests =
                    payload.totalRequests ??
                    payload.total ??
                    state.requests.length;

                state.statusCounts = payload.statusCounts || {};

                state.currentPage = payload.currentPage || payload.page || 1;
                state.totalPages = payload.totalPages || 1;
                state.limit = payload.limit || 10;
            })
            .addCase(fetchAdminSubscriptionRequests.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // Fetch request details
        builder
            .addCase(fetchAdminSubscriptionRequestDetails.pending, (state) => {
                state.detailsLoading = true;
                state.detailsError = null;
            })
            .addCase(
                fetchAdminSubscriptionRequestDetails.fulfilled,
                (state, action) => {
                    state.detailsLoading = false;

                    state.selectedRequest = getRequestFromResponse(
                        action.payload
                    );
                }
            )
            .addCase(
                fetchAdminSubscriptionRequestDetails.rejected,
                (state, action) => {
                    state.detailsLoading = false;
                    state.detailsError = action.payload;
                }
            );

        // All request actions
        const actionThunks = [
            contactSubscriptionCustomer,
            verifySubscriptionRequest,
            updateSubscriptionDelivery,
            approveSubscriptionRequest,
            suggestSubscriptionAlternative,
            rejectSubscriptionRequest,
            sendSubscriptionPaymentRequest,
        ];

        actionThunks.forEach((thunk) => {
            builder
                .addCase(thunk.pending, (state) => {
                    state.actionLoading = true;
                    state.actionError = null;
                    state.successMessage = null;
                })
                .addCase(thunk.fulfilled, (state, action) => {
                    state.actionLoading = false;

                    const payload = action.payload || {};
                    const updatedRequest = getRequestFromResponse(payload);

                    updateRequestInState(state, updatedRequest);

                    state.successMessage =
                        payload.message || "Request updated successfully.";
                })
                .addCase(thunk.rejected, (state, action) => {
                    state.actionLoading = false;
                    state.actionError = action.payload;
                });
        });
    },
});

export const {
    clearSubscriptionRequestErrors,
    clearSubscriptionRequestMessage,
    clearSelectedSubscriptionRequest,
} = slice.actions;

export default slice.reducer;
