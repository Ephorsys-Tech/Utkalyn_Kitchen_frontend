
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

const getResponseData = (response) =>
    response.data?.data || response.data;

const getErrorMessage = (error) =>
    error.response?.data?.message ||
    error.message ||
    "Something went wrong.";

// Fetch all subscription requests
export const fetchAdminSubscriptionRequests = createAsyncThunk(
    "adminSubscriptionRequest/fetchAll",
    async (params = {}, { rejectWithValue }) => {
        try {
            const response = await api.get("/admin/subscription-requests", {
                params,
                withCredentials: true,
            });

            return getResponseData(response);
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

// Fetch single request
export const fetchAdminSubscriptionRequestDetails = createAsyncThunk(
    "adminSubscriptionRequest/fetchDetails",
    async (requestId, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/admin/subscription-requests/${requestId}`,
                { withCredentials: true }
            );

            return getResponseData(response);
        } catch (error) {
            return rejectWithValue(getErrorMessage(error));
        }
    }
);

// Common action handler
const performRequestAction = async (
    action,
    { requestId, data = {} },
    { rejectWithValue }
) => {
    try {
        if (!requestId) {
            return rejectWithValue("Subscription request ID is missing.");
        }

        const response = await api.patch(
            `/admin/subscription-requests/${requestId}/${action}`,
            data,
            { withCredentials: true }
        );

        return getResponseData(response);
    } catch (error) {
        return rejectWithValue(getErrorMessage(error));
    }
};

// Create action thunk with fixed backend action name
const createRequestActionThunk = (type, action) =>
    createAsyncThunk(
        `adminSubscriptionRequest/${type}`,
        (args, thunkAPI) =>
            performRequestAction(action, args || {}, thunkAPI)
    );

// Contact customer
export const contactSubscriptionCustomer =
    createRequestActionThunk("contact", "contact");

// Verify customer and package details
export const verifySubscriptionRequest =
    createRequestActionThunk("verify", "verify");

// Update delivery feasibility
export const updateSubscriptionDelivery =
    createRequestActionThunk("delivery", "delivery");

// Approve request
export const approveSubscriptionRequest =
    createRequestActionThunk("approve", "approve");

// Suggest alternative package/location
export const suggestSubscriptionAlternative =
    createRequestActionThunk("alternative", "alternative");

// Reject request
export const rejectSubscriptionRequest =
    createRequestActionThunk("reject", "reject");

// Send payment request
export const sendSubscriptionPaymentRequest =
    createRequestActionThunk("paymentRequest", "payment-request");
