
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
// HELPER: RESPONSE DATA
// ======================================

const getResponseData = (response) => {
    return response?.data?.data || response?.data || {};
};

// ======================================
// 1. FETCH ALL CUSTOMERS
// Supports Search, Filter & Pagination
// ======================================

export const fetchAdminCustomers = createAsyncThunk(
    "adminCustomer/fetchAdminCustomers",
    async (params = {}, { rejectWithValue }) => {
        try {
            const response = await api.get(
                "/admin/customers",
                {
                    params,
                    withCredentials: true
                }
            );

            return getResponseData(response);

        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Unable to fetch customers."
                )
            );
        }
    }
);

// ======================================
// 2. FETCH CUSTOMER DETAILS
// Includes:
// - Customer Information
// - Subscription History
// - Payment History
// ======================================

export const fetchAdminCustomerDetails = createAsyncThunk(
    "adminCustomer/fetchAdminCustomerDetails",
    async (customerId, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/admin/customers/${customerId}`,
                {
                    withCredentials: true
                }
            );

            const data = getResponseData(response);

            return {
                customer: data.customer || null,

                subscriptionHistory:
                    Array.isArray(data.subscriptionHistory)
                        ? data.subscriptionHistory
                        : [],

                paymentHistory:
                    Array.isArray(data.paymentHistory)
                        ? data.paymentHistory
                        : []
            };

        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Unable to fetch customer details."
                )
            );
        }
    }
);

// ======================================
// 3. UPDATE CUSTOMER DETAILS
// ======================================

export const updateAdminCustomer = createAsyncThunk(
    "adminCustomer/updateAdminCustomer",
    async ({ customerId, updateData }, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                `/admin/customers/${customerId}`,
                updateData,
                {
                    withCredentials: true
                }
            );

            const data = getResponseData(response);

            return {
                customer: data.customer || data,

                message:
                    response.data?.message ||
                    "Customer details updated successfully."
            };

        } catch (error) {
            return rejectWithValue(
                getErrorMessage(
                    error,
                    "Unable to update customer details."
                )
            );
        }
    }
);
