
import { createSlice } from '@reduxjs/toolkit'

import {
    createMealPlan,
    fetchAllMealPlans,
    fetchPublicMealPlans,
    fetchSingleMealPlan,
    updateMealPlan,
    uploadMealPlanImage,
    publishMealPlan,
    unpublishMealPlan,
    archiveMealPlan
} from './mealPlanThunk'

// ===============================
// INITIAL STATE
// ===============================

const initialState = {
    mealPlans: [],
    publicMealPlans: [],
    selectedMealPlan: null,
    uploadedImage: null,

    loading: false,
    publicLoading: false,
    submitLoading: false,
    imageUploadLoading: false,
    actionLoading: false,

    error: null,
    successMessage: null
}

// ===============================
// HELPER: INSERT OR UPDATE
// MEAL PLAN
// ===============================

const upsertMealPlan = (state, newMealPlan) => {
    if (!newMealPlan?._id) return

    const index = state.mealPlans.findIndex(
        (item) => item._id === newMealPlan._id
    )

    if (index !== -1) {
        state.mealPlans[index] = newMealPlan
    } else {
        state.mealPlans.unshift(newMealPlan)
    }

    const publicIndex = state.publicMealPlans.findIndex(
        (item) => item._id === newMealPlan._id
    )

    if (newMealPlan.status === 'published') {
        if (publicIndex !== -1) {
            state.publicMealPlans[publicIndex] = newMealPlan
        } else {
            state.publicMealPlans.unshift(newMealPlan)
        }
    } else if (publicIndex !== -1) {
        state.publicMealPlans.splice(publicIndex, 1)
    }
}

// ===============================
// HELPER: UPDATE STATUS
// ===============================

const updateMealPlanStatus = (state, mealPlan, id, status) => {
    const existingMealPlan = state.mealPlans.find(
        (item) => item._id === id
    )

    const updatedMealPlan = mealPlan?._id
        ? mealPlan
        : existingMealPlan
            ? { ...existingMealPlan, status }
            : null

    if (!updatedMealPlan) return

    upsertMealPlan(state, updatedMealPlan)

    if (state.selectedMealPlan?._id === id) {
        state.selectedMealPlan = updatedMealPlan
    }
}

// ===============================
// MEAL PLAN SLICE
// ===============================

const mealPlanSlice = createSlice({
    name: 'mealPlan',

    initialState,

    reducers: {

        // -------------------------------
        // CLEAR MEAL PLAN ERROR
        // -------------------------------

        clearMealPlanError: (state) => {
            state.error = null
        },

        // -------------------------------
        // CLEAR SUCCESS MESSAGE
        // -------------------------------

        clearMealPlanSuccess: (state) => {
            state.successMessage = null
        },

        // -------------------------------
        // CLEAR SELECTED MEAL PLAN
        // -------------------------------

        clearSelectedMealPlan: (state) => {
            state.selectedMealPlan = null
        },

        // -------------------------------
        // CLEAR UPLOADED IMAGE
        // -------------------------------

        clearUploadedMealPlanImage: (state) => {
            state.uploadedImage = null
        },

        // -------------------------------
        // RESET MEAL PLAN STATE
        // -------------------------------

        resetMealPlanState: () => {
            return { ...initialState }
        }
    },

    // ===============================
    // EXTRA REDUCERS
    // ===============================

    extraReducers: (builder) => {

        builder

            // ==================================
            // CREATE MEAL PLAN
            // ==================================

            .addCase(createMealPlan.pending, (state) => {
                state.submitLoading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(createMealPlan.fulfilled, (state, action) => {
                state.submitLoading = false

                const newMealPlan = action.payload?.mealPlan

                if (newMealPlan?._id) {
                    upsertMealPlan(state, newMealPlan)
                }

                state.successMessage =
                    action.payload?.message ||
                    'Meal plan created successfully.'

                state.error = null
            })

            .addCase(createMealPlan.rejected, (state, action) => {
                state.submitLoading = false

                state.error =
                    action.payload || 'Failed to create meal plan.'
            })

            // ==================================
            // FETCH ALL MEAL PLANS
            // ==================================

            .addCase(fetchAllMealPlans.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(fetchAllMealPlans.fulfilled, (state, action) => {
                state.loading = false

                state.mealPlans = action.payload?.mealPlans || []

                state.error = null
            })

            .addCase(fetchAllMealPlans.rejected, (state, action) => {
                state.loading = false

                state.error =
                    action.payload || 'Failed to fetch meal plans.'
            })

            // ==================================
            // FETCH PUBLIC MEAL PLANS
            // ==================================

            .addCase(fetchPublicMealPlans.pending, (state) => {
                state.publicLoading = true
                state.error = null
            })

            .addCase(fetchPublicMealPlans.fulfilled, (state, action) => {
                state.publicLoading = false

                state.publicMealPlans = action.payload?.mealPlans || []

                state.error = null
            })

            .addCase(fetchPublicMealPlans.rejected, (state, action) => {
                state.publicLoading = false

                state.error =
                    action.payload || 'Failed to fetch public meal plans.'
            })

            // ==================================
            // FETCH SINGLE MEAL PLAN
            // ==================================

            .addCase(fetchSingleMealPlan.pending, (state) => {
                state.loading = true
                state.error = null
                state.selectedMealPlan = null
            })

            .addCase(fetchSingleMealPlan.fulfilled, (state, action) => {
                state.loading = false

                state.selectedMealPlan =
                    action.payload?.mealPlan || null

                state.error = null
            })

            .addCase(fetchSingleMealPlan.rejected, (state, action) => {
                state.loading = false

                state.error =
                    action.payload || 'Failed to fetch meal plan.'
            })

            // ==================================
            // UPDATE MEAL PLAN
            // ==================================

            .addCase(updateMealPlan.pending, (state) => {
                state.submitLoading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(updateMealPlan.fulfilled, (state, action) => {
                state.submitLoading = false

                const updatedMealPlan = action.payload?.mealPlan

                if (updatedMealPlan?._id) {
                    upsertMealPlan(state, updatedMealPlan)
                }

                if (
                    state.selectedMealPlan?._id === updatedMealPlan?._id
                ) {
                    state.selectedMealPlan = updatedMealPlan
                }

                state.successMessage =
                    action.payload?.message ||
                    'Meal plan updated successfully.'

                state.error = null
            })

            .addCase(updateMealPlan.rejected, (state, action) => {
                state.submitLoading = false

                state.error =
                    action.payload || 'Failed to update meal plan.'
            })

            // ==================================
            // UPLOAD FOOD IMAGE
            // ==================================

            .addCase(uploadMealPlanImage.pending, (state) => {
                state.imageUploadLoading = true
                state.error = null
            })

            .addCase(uploadMealPlanImage.fulfilled, (state, action) => {
                state.imageUploadLoading = false

                state.uploadedImage = action.payload?.image || null

                state.successMessage =
                    action.payload?.message ||
                    'Food image uploaded successfully.'

                state.error = null
            })

            .addCase(uploadMealPlanImage.rejected, (state, action) => {
                state.imageUploadLoading = false

                state.error =
                    action.payload || 'Failed to upload food image.'
            })

            // ==================================
            // PUBLISH MEAL PLAN
            // ==================================

            .addCase(publishMealPlan.pending, (state) => {
                state.actionLoading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(publishMealPlan.fulfilled, (state, action) => {
                state.actionLoading = false

                updateMealPlanStatus(
                    state,
                    action.payload?.mealPlan,
                    action.payload?.id,
                    'published'
                )

                state.successMessage =
                    action.payload?.message ||
                    'Meal plan published successfully.'

                state.error = null
            })

            .addCase(publishMealPlan.rejected, (state, action) => {
                state.actionLoading = false

                state.error =
                    action.payload || 'Failed to publish meal plan.'
            })

            // ==================================
            // UNPUBLISH MEAL PLAN
            // ==================================

            .addCase(unpublishMealPlan.pending, (state) => {
                state.actionLoading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(unpublishMealPlan.fulfilled, (state, action) => {
                state.actionLoading = false

                updateMealPlanStatus(
                    state,
                    action.payload?.mealPlan,
                    action.payload?.id,
                    'draft'
                )

                state.successMessage =
                    action.payload?.message ||
                    'Meal plan unpublished successfully.'

                state.error = null
            })

            .addCase(unpublishMealPlan.rejected, (state, action) => {
                state.actionLoading = false

                state.error =
                    action.payload || 'Failed to unpublish meal plan.'
            })

            // ==================================
            // ARCHIVE MEAL PLAN
            // ==================================

            .addCase(archiveMealPlan.pending, (state) => {
                state.actionLoading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(archiveMealPlan.fulfilled, (state, action) => {
                state.actionLoading = false

                const archivedId = action.payload?.id

                state.mealPlans = state.mealPlans.map((item) =>
                    item._id === archivedId
                        ? { ...item, status: 'archived' }
                        : item
                )

                state.publicMealPlans = state.publicMealPlans.filter(
                    (item) => item._id !== archivedId
                )

                if (state.selectedMealPlan?._id === archivedId) {
                    state.selectedMealPlan = {
                        ...state.selectedMealPlan,
                        status: 'archived'
                    }
                }

                state.successMessage =
                    action.payload?.message ||
                    'Meal plan archived successfully.'

                state.error = null
            })

            .addCase(archiveMealPlan.rejected, (state, action) => {
                state.actionLoading = false

                state.error =
                    action.payload || 'Failed to archive meal plan.'
            })
    }
})

// ===============================
// EXPORT ACTIONS
// ===============================

export const {
    clearMealPlanError,
    clearMealPlanSuccess,
    clearSelectedMealPlan,
    clearUploadedMealPlanImage,
    resetMealPlanState
} = mealPlanSlice.actions

export default mealPlanSlice.reducer
