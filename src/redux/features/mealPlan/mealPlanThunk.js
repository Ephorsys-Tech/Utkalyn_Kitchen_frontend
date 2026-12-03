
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
// 1. CREATE MEAL PLAN
// ======================================

export const createMealPlan = createAsyncThunk(
    'mealPlan/createMealPlan',
    async (mealPlanData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/meal-plans',
                mealPlanData,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                mealPlan: data,
                message: response.data.message ||
                    'Meal plan created successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to create meal plan.')
            )
        }
    }
)

// ======================================
// 2. FETCH ALL MEAL PLANS (ADMIN)
// ======================================

export const fetchAllMealPlans = createAsyncThunk(
    'mealPlan/fetchAllMealPlans',
    async (params = {}, { rejectWithValue }) => {
        try {
            const response = await api.get(
                '/meal-plans',
                {
                    params,
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                mealPlans: Array.isArray(data) ? data : [],
                message: response.data.message ||
                    'Meal plans fetched successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to fetch meal plans.')
            )
        }
    }
)

// ======================================
// 3. FETCH PUBLIC MEAL PLANS
// ======================================

export const fetchPublicMealPlans = createAsyncThunk(
    'mealPlan/fetchPublicMealPlans',
    async (params = {}, { rejectWithValue }) => {
        try {
            const response = await api.get(
                '/meal-plans/public',
                {
                    params
                }
            )

            const data = getResponseData(response)

            return {
                mealPlans: Array.isArray(data) ? data : [],
                message: response.data.message ||
                    'Public meal plans fetched successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to fetch public meal plans.')
            )
        }
    }
)

// ======================================
// 4. FETCH SINGLE MEAL PLAN
// ======================================

export const fetchSingleMealPlan = createAsyncThunk(
    'mealPlan/fetchSingleMealPlan',
    async ({ foodPreference, dayOfWeek }, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/meal-plans/${foodPreference}/${dayOfWeek}`
            )

            const data = getResponseData(response)

            return {
                mealPlan: data,
                message: response.data.message ||
                    'Meal plan fetched successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to fetch meal plan.')
            )
        }
    }
)

// ======================================
// 5. UPDATE MEAL PLAN
// ======================================

export const updateMealPlan = createAsyncThunk(
    'mealPlan/updateMealPlan',
    async ({ id, mealPlanData }, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                `/meal-plans/${id}`,
                mealPlanData,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                mealPlan: data,
                message: response.data.message ||
                    'Meal plan updated successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to update meal plan.')
            )
        }
    }
)

// ======================================
// 6. UPLOAD FOOD IMAGE
// ======================================

export const uploadMealPlanImage = createAsyncThunk(
    'mealPlan/uploadMealPlanImage',
    async (imageFile, { rejectWithValue }) => {
        try {
            const formData = new FormData()

            formData.append('image', imageFile)

            const response = await api.post(
                '/meal-plans/upload-image',
                formData,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                image: data,
                message: response.data.message ||
                    'Food image uploaded successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to upload food image.')
            )
        }
    }
)

// ======================================
// 7. PUBLISH MEAL PLAN
// ======================================

export const publishMealPlan = createAsyncThunk(
    'mealPlan/publishMealPlan',
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                `/meal-plans/${id}/publish`,
                {},
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                mealPlan: data,
                id,
                message: response.data.message ||
                    'Meal plan published successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to publish meal plan.')
            )
        }
    }
)

// ======================================
// 8. UNPUBLISH MEAL PLAN
// ======================================

export const unpublishMealPlan = createAsyncThunk(
    'mealPlan/unpublishMealPlan',
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                `/meal-plans/${id}/unpublish`,
                {},
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                mealPlan: data,
                id,
                message: response.data.message ||
                    'Meal plan unpublished successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to unpublish meal plan.')
            )
        }
    }
)

// ======================================
// 9. ARCHIVE MEAL PLAN
// ======================================

export const archiveMealPlan = createAsyncThunk(
    'mealPlan/archiveMealPlan',
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.delete(
                `/meal-plans/${id}`,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                id,
                message: response.data.message ||
                    data.message ||
                    'Meal plan archived successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to archive meal plan.')
            )
        }
    }
)
