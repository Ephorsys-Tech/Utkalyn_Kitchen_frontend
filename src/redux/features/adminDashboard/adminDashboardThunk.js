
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
// HELPER: RESPONSE DATA
// ======================================

const getResponseData = (response) => {
    return response?.data?.data || response?.data || {};
};

// ======================================
// FETCH ADMIN DASHBOARD
// Supported ranges: 7d, 30d, 90d, 1y
// ======================================

export const fetchAdminDashboard = createAsyncThunk(
    "adminDashboard/fetchAdminDashboard",
    async (range = "30d", { rejectWithValue }) => {
        try {
            const response = await api.get(
                "/admin/dashboard",
                {
                    params: { range },
                    withCredentials: true
                }
            );

            return getResponseData(response);

        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Unable to fetch dashboard data."
                )
            );
        }
    }
);
