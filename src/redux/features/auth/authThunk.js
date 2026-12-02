
import { createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

// ======================================
// HELPER: ERROR MESSAGE
// ======================================

const getErrorMessage = (error, fallback) => {
    return (
        error.response?.data?.message ||
        error.message ||
        fallback
    )
}

// ======================================
// HELPER: RESPONSE DATA
// ======================================

const getResponseData = (response) => {
    return response?.data?.data || response?.data || {}
}

// ======================================
// 1. ADMIN LOGIN
// ======================================

export const loginAdmin = createAsyncThunk(
    'auth/loginAdmin',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/admin/login',
                credentials,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                admin: data.admin || null,
                message: data.message || 'Login successful.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Admin login failed.')
            )
        }
    }
)

// ======================================
// 2. FETCH ADMIN PROFILE
// Restore session after page refresh
// ======================================

export const fetchAdminProfile = createAsyncThunk(
    'auth/fetchAdminProfile',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get(
                '/admin/profile',
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            const admin =
                data.admin ||
                data.data?.admin ||
                null

            if (!admin) {
                return rejectWithValue({
                    message: 'Unable to verify admin session.',
                    status: 401
                })
            }

            return { admin }
        } catch (error) {
            return rejectWithValue({
                message: getErrorMessage(
                    error,
                    'Unable to fetch admin profile.'
                ),
                status: error.response?.status || 500
            })
        }
    }
)

// ======================================
// 3. SEND FORGOT PASSWORD OTP
// ======================================

export const forgotPasswordAdmin = createAsyncThunk(
    'auth/forgotPasswordAdmin',
    async (email, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/admin/forgot-password',
                { email },
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                ...data,
                email: data.email || email,
                message: data.message || 'OTP sent successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to send OTP.')
            )
        }
    }
)

// ======================================
// 4. VERIFY FORGOT PASSWORD OTP
// ======================================

export const verifyForgotOtpAdmin = createAsyncThunk(
    'auth/verifyForgotOtpAdmin',
    async (otpData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/admin/verify-forgot-otp',
                otpData,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                ...data,
                message: data.message || 'OTP verified successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'OTP verification failed.')
            )
        }
    }
)

// ======================================
// 5. RESET ADMIN PASSWORD
// ======================================

export const resetPasswordAdmin = createAsyncThunk(
    'auth/resetPasswordAdmin',
    async (resetData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/admin/reset-password',
                resetData,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                ...data,
                message: data.message || 'Password reset successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Password reset failed.')
            )
        }
    }
)

// ======================================
// 6. ADMIN LOGOUT
// ======================================

export const logoutAdmin = createAsyncThunk(
    'auth/logoutAdmin',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/admin/logout',
                {},
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                success: true,
                message: data.message || 'Admin logged out successfully.'
            }
        } catch (error) {
            if (error.response?.status === 401) {
                return {
                    success: true,
                    sessionExpired: true,
                    message: 'Admin session expired.'
                }
            }

            return rejectWithValue(
                getErrorMessage(error, 'Admin logout failed.')
            )
        }
    }
)

// ======================================
// 7. BACKWARD-COMPATIBLE EXPORTS
// Keep existing component imports working
// ======================================

export const sendForgotPasswordOtp = forgotPasswordAdmin

export const verifyForgotPasswordOtp = verifyForgotOtpAdmin
