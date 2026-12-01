
import { createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'


// 1. Customer Registration
export const registerCustomer = createAsyncThunk(
    'customerAuth/registerCustomer',
    async (customerData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/customer/register',
                customerData
            )

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Customer registration failed.'
            )
        }
    }
)

// 2. Verify Registration OTP
export const verifyCustomerOtp = createAsyncThunk(
    'customerAuth/verifyCustomerOtp',
    async (otpData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/customer/verify-otp',
                otpData
            )

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'OTP verification failed.'
            )
        }
    }
)

// 3. Customer Login
export const loginCustomer = createAsyncThunk(
    'customerAuth/loginCustomer',
    async (loginData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/customer/login',
                loginData
            )

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Customer login failed.'
            )
        }
    }
)

// 4. Forgot Password
export const forgotPasswordCustomer = createAsyncThunk(
    'customerAuth/forgotPasswordCustomer',
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/customer/forgot-password',
                data
            )

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Unable to process forgot password request.'
            )
        }
    }
)

// 5. Verify Forgot Password OTP
export const verifyForgotOtpCustomer = createAsyncThunk(
    'customerAuth/verifyForgotOtpCustomer',
    async (otpData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/customer/verify-forgot-otp',
                otpData
            )

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Forgot password OTP verification failed.'
            )
        }
    }
)

// 6. Reset Customer Password
export const resetPasswordCustomer = createAsyncThunk(
    'customerAuth/resetPasswordCustomer',
    async (resetData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/customer/reset-password',
                resetData
            )

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Unable to reset password.'
            )
        }
    }
)

// 7. Customer Logout

export const logoutCustomer = createAsyncThunk(
    'customerAuth/logoutCustomer',
    async (_, { rejectWithValue, getState }) => {
        try {
            const accessToken = getState().customerAuth.accessToken

            if (!accessToken) {
                return rejectWithValue(
                    'Access token not found. Please login again.'
                )
            }

            const response = await api.post(
                '/customer/logout',
                {},
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )

            return response.data
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                'Unable to logout. Please try again.'
            )
        }
    }
)

