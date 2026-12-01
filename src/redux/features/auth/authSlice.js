
import { createSlice } from "@reduxjs/toolkit";

import {
    loginAdmin,
    sendForgotPasswordOtp,
    verifyForgotPasswordOtp,
    resetAdminPassword,
    logoutAdmin,
} from "./authThunk";

// =============================================
// INITIAL STATE
// =============================================

const initialState = {
    admin: null,
    accessToken: null,

    loading: false,
    logoutLoading: false,

    error: null,
    successMessage: null,
    isAuthenticated: false,

    // Forgot Password
    otpSent: false,
    otpVerified: false,
    resetEmail: null,
};

// =============================================
// AUTH SLICE
// =============================================

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        // AUTH START
        authStart: (state) => {
            state.loading = true;
            state.error = null;
        },

        // LOGIN SUCCESS (MANUAL)
        loginSuccess: (state, action) => {
            state.loading = false;
            state.error = null;

            state.admin = action.payload.admin || action.payload;
            state.accessToken = action.payload.accessToken || null;

            state.isAuthenticated = true;
        },

        // AUTH FAILURE
        authFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        // LOGOUT SUCCESS (MANUAL)
        logoutSuccess: () => initialState,

        // OTP SENT SUCCESS
        otpSentSuccess: (state, action) => {
            state.loading = false;
            state.otpSent = true;
            state.resetEmail = action.payload;
        },

        // OTP VERIFIED SUCCESS
        otpVerifiedSuccess: (state) => {
            state.loading = false;
            state.otpVerified = true;
        },

        // PASSWORD RESET SUCCESS
        passwordResetSuccess: (state) => {
            state.loading = false;
            state.otpSent = false;
            state.otpVerified = false;
            state.resetEmail = null;
            state.error = null;
        },

        // CLEAR AUTH ERROR
        clearAuthError: (state) => {
            state.error = null;
        },
    },

    // =============================================
    // ASYNC THUNKS
    // =============================================

    extraReducers: (builder) => {
        // =====================================
        // ADMIN LOGIN
        // =====================================

        builder
            .addCase(loginAdmin.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginAdmin.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;

                state.admin = action.payload.admin;
                state.accessToken = action.payload.accessToken;

                state.isAuthenticated = true;
            })
            .addCase(loginAdmin.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // =====================================
        // SEND FORGOT PASSWORD OTP
        // =====================================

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

        // =====================================
        // VERIFY OTP
        // =====================================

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

        // =====================================
        // RESET PASSWORD
        // =====================================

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

                state.successMessage =
                    action.payload.message || "Password reset successfully";

                state.error = null;
            })
            .addCase(resetAdminPassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

        // =====================================
        // ADMIN LOGOUT
        // =====================================

        builder
            .addCase(logoutAdmin.pending, (state) => {
                state.logoutLoading = true;
                state.error = null;
            })
            .addCase(logoutAdmin.fulfilled, () => {
                return initialState;
            })
            .addCase(logoutAdmin.rejected, (state, action) => {
                state.logoutLoading = false;
                state.error = action.payload;
            });
    },
});

// =============================================
// EXPORT ACTIONS
// =============================================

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

// =============================================
// EXPORT REDUCER
// =============================================

export default authSlice.reducer;
