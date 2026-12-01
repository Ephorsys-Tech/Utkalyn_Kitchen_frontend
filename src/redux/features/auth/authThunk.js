
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

// =============================================
// ADMIN LOGIN
// =============================================

export const loginAdmin = createAsyncThunk(
    "auth/loginAdmin",
    async (credentials, { rejectWithValue }) => {
        try {
            const { data } = await api.post("/admin/login", credentials);

            // Preserve both admin details and access token
            const response = data.data || data;

            return {
                admin: response.admin || response,
                accessToken: response.accessToken || data.accessToken,
            };
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Invalid email or password"
            );
        }
    }
);

// =============================================
// FORGOT PASSWORD - SEND OTP
// =============================================

export const sendForgotPasswordOtp = createAsyncThunk(
    "auth/sendForgotPasswordOtp",
    async (email, { rejectWithValue }) => {
        try {
            const { data } = await api.post("/admin/forgot-password", {
                email,
            });

            return {
                email,
                message: data.message,
            };
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Unable to send OTP"
            );
        }
    }
);

// =============================================
// VERIFY OTP
// =============================================

export const verifyForgotPasswordOtp = createAsyncThunk(
    "auth/verifyForgotPasswordOtp",
    async ({ email, otp }, { rejectWithValue }) => {
        try {
            const { data } = await api.post("/admin/verify-forgot-otp", {
                email,
                otp,
            });

            return data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Invalid or expired OTP"
            );
        }
    }
);

// =============================================
// RESET PASSWORD
// =============================================

export const resetAdminPassword = createAsyncThunk(
    "auth/resetAdminPassword",
    async (
        { email, newPassword, confirmPassword },
        { rejectWithValue }
    ) => {
        try {
            const { data } = await api.post("/admin/reset-password", {
                email,
                newPassword,
                confirmPassword,
            });

            return data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Password reset failed"
            );
        }
    }
);

// =============================================
// ADMIN LOGOUT
// =============================================

export const logoutAdmin = createAsyncThunk(
    "auth/logoutAdmin",
    async (_, { getState, rejectWithValue }) => {
        try {
            // Get access token from Redux
            const accessToken = getState().auth.accessToken;

            if (!accessToken) {
                return rejectWithValue("Access token is missing. Please login again.");
            }

            // Send access token through Authorization header
            const { data } = await api.post(
                "/admin/logout",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                }
            );

            return data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Unable to logout. Please try again."
            );
        }
    }
);
