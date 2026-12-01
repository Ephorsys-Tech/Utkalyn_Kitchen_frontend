
import { createSlice } from "@reduxjs/toolkit";

import {
    loginAdmin,
    sendForgotPasswordOtp,
    verifyForgotPasswordOtp,
    resetAdminPassword,
} from "./authThunk";

const initialState = {
    admin: null,
    loading: false,
    error: null,
    successMessage: null,
    isAuthenticated: false,

    // Forgot Password
    otpSent: false,
    otpVerified: false,
    resetEmail: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        authStart: (state) => {
            state.loading = true;
            state.error = null;
        },

        loginSuccess: (state, action) => {
            state.loading = false;
            state.error = null;
            state.admin = action.payload;
            state.isAuthenticated = true;
        },

        authFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        logoutSuccess: (state) => {
            return initialState;
        },

        otpSentSuccess: (state, action) => {
            state.loading = false;
            state.otpSent = true;
            state.resetEmail = action.payload;
        },

        otpVerifiedSuccess: (state) => {
            state.loading = false;
            state.otpVerified = true;
        },

        passwordResetSuccess: (state) => {
            state.loading = false;
            state.otpSent = false;
            state.otpVerified = false;
            state.resetEmail = null;
            state.error = null;
        },

        clearAuthError: (state) => {
            state.error = null;
        },
    },

    // =============================================
    // ASYNC THUNKS
    // =============================================

    extraReducers: (builder) => {

        // ADMIN LOGIN
        builder
            .addCase(loginAdmin.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginAdmin.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.admin = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(loginAdmin.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // SEND OTP
        builder
            .addCase(sendForgotPasswordOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.successMessage = null;
            })
            .addCase(sendForgotPasswordOtp.fulfilled, (state, action) => {
                state.loading = false;
                state.otpSent = true;
                state.resetEmail = action.payload.email;
                state.successMessage = action.payload.message;
            })
            .addCase(sendForgotPasswordOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // VERIFY OTP
        builder
            .addCase(verifyForgotPasswordOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(verifyForgotPasswordOtp.fulfilled, (state) => {
                state.loading = false;
                state.otpVerified = true;
                state.error = null;
            })
            .addCase(verifyForgotPasswordOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // RESET PASSWORD
        builder
            .addCase(resetAdminPassword.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(resetAdminPassword.fulfilled, (state, action) => {
                state.loading = false;
                state.otpSent = false;
                state.otpVerified = false;
                state.resetEmail = null;
                state.successMessage = action.payload.message ||
                    "Password reset successfully";
                state.error = null;
            })
            .addCase(resetAdminPassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const {
    authStart,
    loginSuccess,
    authFailure,
    logoutSuccess,
    otpSentSuccess,
    otpVerifiedSuccess,
    passwordResetSuccess,
    clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
