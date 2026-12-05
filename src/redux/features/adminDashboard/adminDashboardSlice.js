
import { createSlice } from "@reduxjs/toolkit";
import { fetchAdminDashboard } from "./adminDashboardThunk";

// ======================================
// INITIAL STATE
// ======================================

const initialState = {
    overview: {
        totalCustomers: 0,
        activeSubscriptions: 0,
        totalRevenue: 0,
        growth: {
            customers: 0,
            subscriptions: 0,
            revenue: 0
        }
    },

    revenueOverview: [],

    subscriptionStatus: {
        active: 0,
        paused: 0,
        completed: 0,
        cancelled: 0,
        pending: 0,
        expired: 0
    },

    recentPayments: [],
    recentSubscriptions: [],

    filters: {
        range: "30d",
        startDate: null,
        endDate: null
    },

    loading: false,
    error: null
};

// ======================================
// ADMIN DASHBOARD SLICE
// ======================================

const adminDashboardSlice = createSlice({
    name: "adminDashboard",
    initialState,

    reducers: {
        clearDashboardError: (state) => {
            state.error = null;
        },

        resetAdminDashboard: () => {
            return { ...initialState };
        }
    },

    extraReducers: (builder) => {
        builder

            // ==================================
            // FETCH DASHBOARD PENDING
            // ==================================

            .addCase(fetchAdminDashboard.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // ==================================
            // FETCH DASHBOARD SUCCESS
            // ==================================

            .addCase(fetchAdminDashboard.fulfilled, (state, action) => {
                state.loading = false;

                const data = action.payload || {};

                state.overview = {
                    ...initialState.overview,
                    ...(data.overview || {}),
                    growth: {
                        ...initialState.overview.growth,
                        ...(data.overview?.growth || {})
                    }
                };

                state.revenueOverview =
                    data.revenueOverview || [];

                state.subscriptionStatus = {
                    ...initialState.subscriptionStatus,
                    ...(data.subscriptionStatus || {})
                };

                state.recentPayments =
                    data.recentPayments || [];

                state.recentSubscriptions =
                    data.recentSubscriptions || [];

                state.filters = {
                    ...initialState.filters,
                    ...(data.filters || {})
                };

                state.error = null;
            })

            // ==================================
            // FETCH DASHBOARD FAILED
            // ==================================

            .addCase(fetchAdminDashboard.rejected, (state, action) => {
                state.loading = false;

                state.error =
                    action.payload ||
                    "Unable to fetch dashboard data.";
            });
    }
});

// ======================================
// EXPORT ACTIONS
// ======================================

export const {
    clearDashboardError,
    resetAdminDashboard
} = adminDashboardSlice.actions;

export default adminDashboardSlice.reducer;
