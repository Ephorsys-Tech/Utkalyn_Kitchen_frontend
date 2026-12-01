
import { createSlice } from '@reduxjs/toolkit'

import {
    registerCustomer,
    verifyCustomerOtp,
    loginCustomer,
    forgotPasswordCustomer,
    verifyForgotOtpCustomer,
    resetPasswordCustomer,
    logoutCustomer
} from './customerAuthThunk'

const initialState = {
    customer: null,
    accessToken: null,
    resetToken: null,

    isAuthenticated: false,

    loading: false,
    logoutLoading: false,

    error: null,
    success: false,
    message: null
}

const customerAuthSlice = createSlice({
    name: 'customerAuth',

    initialState,

    reducers: {
        // Clear Customer Error
        clearCustomerError: state => {
            state.error = null
        },

        // Clear Customer Success
        clearCustomerSuccess: state => {
            state.success = false
            state.message = null
        },

        // Clear Reset Token
        clearResetToken: state => {
            state.resetToken = null
        },

        // Clear Customer Authentication
        clearCustomerAuth: state => {
            state.customer = null
            state.accessToken = null
            state.resetToken = null
            state.isAuthenticated = false
            state.loading = false
            state.logoutLoading = false
            state.error = null
            state.success = false
            state.message = null
        }
    },

    extraReducers: builder => {
        builder

            // =====================================
            // CUSTOMER REGISTRATION
            // =====================================

            .addCase(registerCustomer.pending, state => {
                state.loading = true
                state.error = null
                state.success = false
            })

            .addCase(registerCustomer.fulfilled, (state, action) => {
                state.loading = false
                state.success = true
                state.message = action.payload?.message || 'OTP sent successfully.'
                state.error = null
            })

            .addCase(registerCustomer.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.success = false
            })

            // =====================================
            // VERIFY REGISTRATION OTP
            // =====================================

            .addCase(verifyCustomerOtp.pending, state => {
                state.loading = true
                state.error = null
            })

            .addCase(verifyCustomerOtp.fulfilled, (state, action) => {
                state.loading = false
                state.success = true
                state.message =
                    action.payload?.message ||
                    'Phone number verified successfully.'
                state.error = null
            })

            .addCase(verifyCustomerOtp.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.success = false
            })

            // =====================================
            // CUSTOMER LOGIN
            // =====================================

            .addCase(loginCustomer.pending, state => {
                state.loading = true
                state.error = null
                state.success = false
            })

            .addCase(loginCustomer.fulfilled, (state, action) => {
                state.loading = false

                const response = action.payload?.data || action.payload

                state.customer = response?.customer || null
                state.accessToken = response?.accessToken || null
                state.isAuthenticated = Boolean(
                    response?.accessToken && response?.customer
                )

                state.success = true
                state.message =
                    action.payload?.message || 'Login successful.'
                state.error = null
            })

            .addCase(loginCustomer.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.success = false
            })

            // =====================================
            // FORGOT PASSWORD
            // =====================================

            .addCase(forgotPasswordCustomer.pending, state => {
                state.loading = true
                state.error = null
                state.success = false
            })

            .addCase(forgotPasswordCustomer.fulfilled, (state, action) => {
                state.loading = false
                state.success = true
                state.message =
                    action.payload?.message || 'OTP sent successfully.'
                state.error = null
            })

            .addCase(forgotPasswordCustomer.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.success = false
            })

            // =====================================
            // VERIFY FORGOT PASSWORD OTP
            // =====================================

            .addCase(verifyForgotOtpCustomer.pending, state => {
                state.loading = true
                state.error = null
                state.resetToken = null
            })

            .addCase(verifyForgotOtpCustomer.fulfilled, (state, action) => {
                state.loading = false

                const response = action.payload?.data || action.payload

                state.resetToken = response?.resetToken || null
                state.success = true
                state.message =
                    action.payload?.message || 'OTP verified successfully.'
                state.error = null
            })

            .addCase(verifyForgotOtpCustomer.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.resetToken = null
                state.success = false
            })

            // =====================================
            // RESET PASSWORD
            // =====================================

            .addCase(resetPasswordCustomer.pending, state => {
                state.loading = true
                state.error = null
            })

            .addCase(resetPasswordCustomer.fulfilled, (state, action) => {
                state.loading = false
                state.resetToken = null
                state.success = true
                state.message =
                    action.payload?.message || 'Password reset successfully.'
                state.error = null
            })

            .addCase(resetPasswordCustomer.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
                state.success = false
            })

            // =====================================
            // CUSTOMER LOGOUT
            // =====================================

            .addCase(logoutCustomer.pending, state => {
                state.logoutLoading = true
                state.error = null
            })

            .addCase(logoutCustomer.fulfilled, () => {
                return {
                    ...initialState
                }
            })

            .addCase(logoutCustomer.rejected, (state, action) => {
                state.logoutLoading = false
                state.error = action.payload
            })
    }
})

export const {
    clearCustomerError,
    clearCustomerSuccess,
    clearResetToken,
    clearCustomerAuth
} = customerAuthSlice.actions

export default customerAuthSlice.reducer
