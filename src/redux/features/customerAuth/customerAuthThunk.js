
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
// 1. CUSTOMER REGISTRATION
// ======================================

export const registerCustomer = createAsyncThunk(
    "customerAuth/registerCustomer",
    async (customerData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/register",
                customerData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Customer registration failed.")
            );
        }
    }
);

// ======================================
// 2. VERIFY REGISTRATION OTP
// ======================================

export const verifyCustomerOtp = createAsyncThunk(
    "customerAuth/verifyCustomerOtp",
    async (otpData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/verify-otp",
                otpData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "OTP verification failed.")
            );
        }
    }
);

// ======================================
// 3. CUSTOMER LOGIN
// ======================================

export const loginCustomer = createAsyncThunk(
    "customerAuth/loginCustomer",
    async (loginData, { rejectWithValue, dispatch }) => {
        try {
            const response = await api.post(
                "/customer/login",
                loginData,
                {
                    withCredentials: true,
                }
            );

            // Login successful: fetch complete customer profile.
            await dispatch(fetchCustomerProfile()).unwrap();

            return response.data;

        } catch (error) {
            return rejectWithValue(
                typeof error === "string"
                    ? error
                    : getErrorMessage(
                        error,
                        "Customer login failed."
                    )
            );
        }
    }
);

// ======================================
// 4. FORGOT PASSWORD
// ======================================

export const forgotPasswordCustomer = createAsyncThunk(
    "customerAuth/forgotPasswordCustomer",
    async (data, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/forgot-password",
                data
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Unable to process forgot password request."
                )
            );
        }
    }
);

// ======================================
// 5. VERIFY FORGOT PASSWORD OTP
// ======================================

export const verifyForgotOtpCustomer = createAsyncThunk(
    "customerAuth/verifyForgotOtpCustomer",
    async (otpData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/verify-forgot-otp",
                otpData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Forgot password OTP verification failed."
                )
            );
        }
    }
);

// ======================================
// 6. RESET CUSTOMER PASSWORD
// ======================================

export const resetPasswordCustomer = createAsyncThunk(
    "customerAuth/resetPasswordCustomer",
    async (resetData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/reset-password",
                resetData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Unable to reset password.")
            );
        }
    }
);

// ======================================
// 7. CUSTOMER LOGOUT
// ======================================

export const logoutCustomer = createAsyncThunk(
    "customerAuth/logoutCustomer",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/logout",
                {},
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            if (error.response?.status === 401) {
                return {
                    success: true,
                    sessionExpired: true,
                    message: "Session expired. Logged out locally.",
                };
            }

            return rejectWithValue(
                getErrorMessage(error, "Unable to logout. Please try again.")
            );
        }
    }
);

// ======================================
// 8. FETCH CUSTOMER PROFILE
// ======================================

export const fetchCustomerProfile = createAsyncThunk(
    "customerAuth/fetchCustomerProfile",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get(
                "/customer/profile",
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue({
                message: getErrorMessage(
                    error,
                    "Unable to fetch customer profile."
                ),
                status: error.response?.status || 500,
            });
        }
    }
);

// ======================================
// 9. UPDATE CUSTOMER PROFILE
// ======================================

export const updateCustomerProfile = createAsyncThunk(
    "customerAuth/updateCustomerProfile",
    async (profileData, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                "/customer/profile",
                profileData,
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Unable to update customer profile.")
            );
        }
    }
);

// ======================================
// 10. UPLOAD CUSTOMER PROFILE IMAGE
// ======================================

export const uploadCustomerProfileImage = createAsyncThunk(
    "customerAuth/uploadProfileImage",
    async (imageFile, { rejectWithValue }) => {
        try {
            if (!imageFile) {
                return rejectWithValue("Please select an image.");
            }

            const formData = new FormData();

            formData.append("profileImage", imageFile);

            const response = await api.patch(
                "/customer/profile/image",
                formData,
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Profile image upload failed.")
            );
        }
    }
);

// ======================================
// 11. ADD CUSTOMER ADDRESS
// ======================================

export const addCustomerAddress = createAsyncThunk(
    "customerAuth/addCustomerAddress",
    async (addressData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                "/customer/addresses",
                addressData,
                {
                    withCredentials: true,
                }
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, "Unable to add new address.")
            );
        }
    }
);
