
import { createSlice } from '@reduxjs/toolkit'

import {
    loginAdmin,
    fetchAdminProfile,
    forgotPasswordAdmin,
    verifyForgotOtpAdmin,
    resetPasswordAdmin,
    logoutAdmin
} from './authThunk'

// ===============================
// INITIAL STATE
// ===============================
const initialState = {
    admin: null,

    loading: false,
    logoutLoading: false,

    error: null,
    successMessage: null,

    isAuthenticated: false,

    otpSent: false,
    otpVerified: false,

    resetEmail: null
}

// ===============================
// AUTH SLICE
// ===============================
const authSlice = createSlice({
    name: 'auth',

    initialState,

    reducers: {
        // Start authentication loading
        authStart: (state) => {
            state.loading = true
            state.error = null
            state.successMessage = null
        },

        // Manual login success
        loginSuccess: (state, action) => {
            const response = action.payload

            state.admin = response?.admin || response || null
            state.isAuthenticated = Boolean(state.admin)

            state.loading = false
            state.error = null
        },

        // Authentication failure
        authFailure: (state, action) => {
            state.loading = false
            state.error = action.payload
        },

        // Manual logout
        logoutSuccess: () => {
            return { ...initialState }
        },

        // OTP sent successfully
        otpSentSuccess: (state, action) => {
            state.otpSent = true
            state.otpVerified = false
            state.resetEmail = action.payload?.email || state.resetEmail
            state.successMessage =
                action.payload?.message || 'OTP sent successfully.'
            state.error = null
        },

        // OTP verified successfully
        otpVerifiedSuccess: (state, action) => {
            state.otpVerified = true
            state.successMessage =
                action.payload?.message || 'OTP verified successfully.'
            state.error = null
        },

        // Password reset successfully
        passwordResetSuccess: (state, action) => {
            state.otpSent = false
            state.otpVerified = false
            state.successMessage =
                action.payload?.message || 'Password reset successfully.'
            state.error = null
        },

        // Clear authentication error
        clearAuthError: (state) => {
            state.error = null
        },

        // Clear success message
        clearAuthSuccess: (state) => {
            state.successMessage = null
        },

        // Clear Admin authentication locally
        clearAdminAuth: () => {
            return { ...initialState }
        }
    },

    // ===============================
    // EXTRA REDUCERS
    // ===============================
    extraReducers: (builder) => {
        builder

            // -------------------------------
            // ADMIN LOGIN
            // -------------------------------
            .addCase(loginAdmin.pending, (state) => {
                state.loading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(loginAdmin.fulfilled, (state, action) => {
                state.loading = false

                state.admin = action.payload?.admin || null
                state.isAuthenticated = Boolean(state.admin)

                state.error = null
                state.successMessage =
                    action.payload?.message || 'Login successful.'
            })

            .addCase(loginAdmin.rejected, (state, action) => {
                state.loading = false
                state.admin = null
                state.isAuthenticated = false

                state.error = action.payload || 'Admin login failed.'
            })

            // -------------------------------
            // RESTORE ADMIN SESSION
            // -------------------------------
            .addCase(fetchAdminProfile.pending, (state) => {
                state.loading = true
            })

            .addCase(fetchAdminProfile.fulfilled, (state, action) => {
                state.loading = false

                state.admin = action.payload?.admin || null
                state.isAuthenticated = Boolean(state.admin)

                state.error = null
            })

            .addCase(fetchAdminProfile.rejected, (state) => {
                state.loading = false
                state.admin = null
                state.isAuthenticated = false
            })

            // -------------------------------
            // FORGOT PASSWORD
            // -------------------------------
            .addCase(forgotPasswordAdmin.pending, (state) => {
                state.loading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(forgotPasswordAdmin.fulfilled, (state, action) => {
                state.loading = false
                state.otpSent = true
                state.otpVerified = false

                state.resetEmail =
                    action.payload?.email || state.resetEmail

                state.successMessage =
                    action.payload?.message || 'OTP sent successfully.'
            })

            .addCase(forgotPasswordAdmin.rejected, (state, action) => {
                state.loading = false
                state.error =
                    action.payload || 'Failed to send OTP.'
            })

            // -------------------------------
            // VERIFY FORGOT PASSWORD OTP
            // -------------------------------
            .addCase(verifyForgotOtpAdmin.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(verifyForgotOtpAdmin.fulfilled, (state, action) => {
                state.loading = false
                state.otpVerified = true

                state.successMessage =
                    action.payload?.message || 'OTP verified successfully.'
            })

            .addCase(verifyForgotOtpAdmin.rejected, (state, action) => {
                state.loading = false
                state.otpVerified = false

                state.error =
                    action.payload || 'OTP verification failed.'
            })

            // -------------------------------
            // RESET PASSWORD
            // -------------------------------
            .addCase(resetPasswordAdmin.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(resetPasswordAdmin.fulfilled, (state, action) => {
                state.loading = false
                state.otpSent = false
                state.otpVerified = false
                state.resetEmail = null

                state.successMessage =
                    action.payload?.message || 'Password reset successfully.'
            })

            .addCase(resetPasswordAdmin.rejected, (state, action) => {
                state.loading = false

                state.error =
                    action.payload || 'Password reset failed.'
            })

            // -------------------------------
            // ADMIN LOGOUT
            // -------------------------------
            .addCase(logoutAdmin.pending, (state) => {
                state.logoutLoading = true
                state.error = null
            })

            .addCase(logoutAdmin.fulfilled, () => {
                return { ...initialState }
            })

            .addCase(logoutAdmin.rejected, (state, action) => {
                state.logoutLoading = false

                state.error =
                    action.payload || 'Admin logout failed.'
            })
    }
})

// ===============================
// EXPORT ACTIONS
// ===============================
export const {
    authStart,
    loginSuccess,
    authFailure,
    logoutSuccess,
    otpSentSuccess,
    otpVerifiedSuccess,
    passwordResetSuccess,
    clearAuthError,
    clearAuthSuccess,
    clearAdminAuth
} = authSlice.actions

export default authSlice.reducer
