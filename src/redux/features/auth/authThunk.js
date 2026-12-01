
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";


// =============================================
// ADMIN LOGIN
// =============================================

export const loginAdmin = createAsyncThunk(
    "auth/loginAdmin",
    async (credentials, { rejectWithValue }) => {
        try {
            const { data } = await api.post(
                "/admin/login",
                credentials
            );

            return data.data?.admin || data.admin || data.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Invalid email or password"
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
            const { data } = await api.post(
                "/admin/forgot-password",
                { email }
            );

            return {
                email,
                message: data.message,
            };
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Unable to send OTP"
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
            const { data } = await api.post(
                "/admin/verify-forgot-otp",
                { email, otp }
            );

            return data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Invalid or expired OTP"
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
            const { data } = await api.post(
                "/admin/reset-password",
                {
                    email,
                    newPassword,
                    confirmPassword,
                }
            );

            return data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Password reset failed"
            );
        }
    }
);
