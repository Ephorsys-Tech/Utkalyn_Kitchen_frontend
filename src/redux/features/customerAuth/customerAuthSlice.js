
import { createSlice } from "@reduxjs/toolkit";

import {
    registerCustomer,
    verifyCustomerOtp,
    loginCustomer,
    forgotPasswordCustomer,
    verifyForgotOtpCustomer,
    resetPasswordCustomer,
    logoutCustomer,
    fetchCustomerProfile,
    updateCustomerProfile,
    uploadCustomerProfileImage,
    addCustomerAddress,
} from "./customerAuthThunk";

// ======================================
// INITIAL STATE
// ======================================

const initialState = {
    customer: null,

    // Password reset
    resetToken: null,

    isAuthenticated: false,

    // Authentication loading
    loading: false,
    logoutLoading: false,

    // Profile loading
    profileLoading: false,
    profileUpdating: false,

    // Address loading
    addressAdding: false,

    // Profile image loading
    profileImageUploading: false,

    // Profile messages
    profileError: null,
    profileMessage: null,

    // Address messages
    addressError: null,
    addressMessage: null,

    // Profile image error
    profileImageError: null,

    // General messages
    error: null,
    success: false,
    message: null,
};

// ======================================
// CUSTOMER AUTH SLICE
// ======================================

const customerAuthSlice = createSlice({
    name: "customerAuth",

    initialState,

    reducers: {

        // ======================================
        // CLEAR CUSTOMER ERROR
        // ======================================

        clearCustomerError: (state) => {
            state.error = null;
        },

        // ======================================
        // CLEAR CUSTOMER SUCCESS
        // ======================================

        clearCustomerSuccess: (state) => {
            state.success = false;
            state.message = null;
        },

        // ======================================
        // CLEAR RESET TOKEN
        // ======================================

        clearResetToken: (state) => {
            state.resetToken = null;
        },

        // ======================================
        // CLEAR PROFILE ERROR
        // ======================================

        clearProfileError: (state) => {
            state.profileError = null;
        },

        // ======================================
        // CLEAR PROFILE MESSAGE
        // ======================================

        clearProfileMessage: (state) => {
            state.profileMessage = null;
        },

        // ======================================
        // CLEAR ADDRESS ERROR
        // ======================================

        clearAddressError: (state) => {
            state.addressError = null;
        },

        // ======================================
        // CLEAR ADDRESS MESSAGE
        // ======================================

        clearAddressMessage: (state) => {
            state.addressMessage = null;
        },

        // ======================================
        // CLEAR PROFILE IMAGE ERROR
        // ======================================

        clearProfileImageError: (state) => {
            state.profileImageError = null;
        },

        // ======================================
        // CLEAR CUSTOMER AUTHENTICATION
        // ======================================

        clearCustomerAuth: () => {
            return { ...initialState };
        },
    },

    // ======================================
    // EXTRA REDUCERS
    // ======================================

    extraReducers: (builder) => {
        builder

            // =====================================
            // CUSTOMER REGISTRATION
            // =====================================

            .addCase(registerCustomer.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })

            .addCase(registerCustomer.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;

                state.message =
                    action.payload?.message ||
                    "OTP sent successfully.";

                state.error = null;
            })

            .addCase(registerCustomer.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // =====================================
            // VERIFY REGISTRATION OTP
            // =====================================

            .addCase(verifyCustomerOtp.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(verifyCustomerOtp.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;

                state.message =
                    action.payload?.message ||
                    "Phone number verified successfully.";

                state.error = null;
            })

            .addCase(verifyCustomerOtp.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // =====================================
            // CUSTOMER LOGIN
            // =====================================

            .addCase(loginCustomer.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })

            .addCase(loginCustomer.fulfilled, (state, action) => {
                state.loading = false;

                const response =
                    action.payload?.data || action.payload;

                state.customer = response?.customer || null;

                state.isAuthenticated = Boolean(
                    response?.customer
                );

                state.success = true;

                state.message =
                    response?.message ||
                    "Login successful.";

                state.error = null;
            })

            .addCase(loginCustomer.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // =====================================
            // FORGOT PASSWORD
            // =====================================

            .addCase(forgotPasswordCustomer.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })

            .addCase(forgotPasswordCustomer.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;

                state.message =
                    action.payload?.message ||
                    "OTP sent successfully.";

                state.error = null;
            })

            .addCase(forgotPasswordCustomer.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // =====================================
            // VERIFY FORGOT PASSWORD OTP
            // =====================================

            .addCase(verifyForgotOtpCustomer.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.resetToken = null;
            })

            .addCase(verifyForgotOtpCustomer.fulfilled, (state, action) => {
                state.loading = false;

                const response =
                    action.payload?.data || action.payload;

                state.resetToken = response?.resetToken || null;

                state.success = true;

                state.message =
                    response?.message ||
                    "OTP verified successfully.";

                state.error = null;
            })

            .addCase(verifyForgotOtpCustomer.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.resetToken = null;
                state.success = false;
            })

            // =====================================
            // RESET PASSWORD
            // =====================================

            .addCase(resetPasswordCustomer.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(resetPasswordCustomer.fulfilled, (state, action) => {
                state.loading = false;
                state.resetToken = null;

                state.success = true;

                state.message =
                    action.payload?.message ||
                    "Password reset successfully.";

                state.error = null;
            })

            .addCase(resetPasswordCustomer.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // =====================================
            // CUSTOMER LOGOUT
            // =====================================

            .addCase(logoutCustomer.pending, (state) => {
                state.logoutLoading = true;
                state.error = null;
            })

            .addCase(logoutCustomer.fulfilled, () => {
                return { ...initialState };
            })

            .addCase(logoutCustomer.rejected, (state, action) => {
                state.logoutLoading = false;
                state.error = action.payload;
            })

            // =====================================
            // FETCH CUSTOMER PROFILE
            // RESTORE SESSION AFTER PAGE REFRESH
            // =====================================

            .addCase(fetchCustomerProfile.pending, (state) => {
                state.profileLoading = true;
                state.profileError = null;
                state.profileMessage = null;
            })

            .addCase(fetchCustomerProfile.fulfilled, (state, action) => {
                state.profileLoading = false;

                const response =
                    action.payload?.data || action.payload;

                state.customer =
                    response?.customer || response;

                state.isAuthenticated = Boolean(state.customer);

                state.profileError = null;
            })

            .addCase(fetchCustomerProfile.rejected, (state, action) => {
                state.profileLoading = false;

                const error = action.payload;

                state.profileError =
                    error?.message || error;

                if (error?.status === 401) {
                    state.customer = null;
                    state.isAuthenticated = false;
                }
            })

            // =====================================
            // UPDATE CUSTOMER PROFILE
            // =====================================

            .addCase(updateCustomerProfile.pending, (state) => {
                state.profileUpdating = true;
                state.profileError = null;
                state.profileMessage = null;
            })

            .addCase(updateCustomerProfile.fulfilled, (state, action) => {
                state.profileUpdating = false;

                const response =
                    action.payload?.data || action.payload;

                if (response?.customer) {
                    state.customer = response.customer;
                }

                state.profileMessage =
                    response?.message ||
                    "Profile updated successfully.";

                state.profileError = null;
            })

            .addCase(updateCustomerProfile.rejected, (state, action) => {
                state.profileUpdating = false;
                state.profileError = action.payload;
            })

            // =====================================
            // UPLOAD CUSTOMER PROFILE IMAGE
            // =====================================

            .addCase(uploadCustomerProfileImage.pending, (state) => {
                state.profileImageUploading = true;
                state.profileImageError = null;
            })

            .addCase(uploadCustomerProfileImage.fulfilled, (state, action) => {
                state.profileImageUploading = false;

                const response =
                    action.payload?.data || action.payload;

                if (response?.customer) {
                    state.customer = response.customer;
                } else if (response?.profileImage && state.customer) {
                    state.customer.profileImage = response.profileImage;
                }

                state.profileImageError = null;
            })

            .addCase(uploadCustomerProfileImage.rejected, (state, action) => {
                state.profileImageUploading = false;
                state.profileImageError = action.payload;
            })

            // =====================================
            // ADD CUSTOMER ADDRESS
            // =====================================

            .addCase(addCustomerAddress.pending, (state) => {
                state.addressAdding = true;
                state.addressError = null;
                state.addressMessage = null;
            })

            .addCase(addCustomerAddress.fulfilled, (state, action) => {
                state.addressAdding = false;

                const response =
                    action.payload?.data || action.payload;

                if (response?.customer) {
                    state.customer = response.customer;
                }

                state.addressMessage =
                    response?.message ||
                    "Address added successfully.";

                state.addressError = null;
            })

            .addCase(addCustomerAddress.rejected, (state, action) => {
                state.addressAdding = false;
                state.addressError = action.payload;
            });
    },
});

// ======================================
// EXPORT ACTIONS
// ======================================

export const {
    clearCustomerError,
    clearCustomerSuccess,
    clearResetToken,
    clearCustomerAuth,
    clearProfileError,
    clearProfileMessage,
    clearAddressError,
    clearAddressMessage,
    clearProfileImageError,
} = customerAuthSlice.actions;

// ======================================
// EXPORT REDUCER
// ======================================

export default customerAuthSlice.reducer;
