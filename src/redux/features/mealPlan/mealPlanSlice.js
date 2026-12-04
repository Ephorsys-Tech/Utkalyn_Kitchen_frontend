
import { createSlice } from "@reduxjs/toolkit";

import {
    createMealPlan,
    fetchAllMealPlans,
    fetchPublicMealPlans,
    fetchSingleMealPlan,
    updateMealPlan,
    uploadMealPlanImage,
    publishMealPlan,
    unpublishMealPlan,
    archiveMealPlan,
} from "./mealPlanThunk";

// ======================================
// INITIAL STATE
// ======================================

const initialState = {
    // Admin data
    mealPlans: [],
    selectedMealPlan: null,

    // Public website data
    publicMealPlans: [],

    // Loading states
    loading: false,
    publicLoading: false,
    submitLoading: false,
    actionLoading: false,
    imageUploadLoading: false,

    // Messages
    error: null,
    publicError: null,
    successMessage: null,
};

// ======================================
// HELPER: UPDATE MEAL PLAN IN ARRAY
// ======================================

const upsertMealPlan = (state, mealPlan) => {
    if (!mealPlan?._id) return;

    const index = state.mealPlans.findIndex(
        (item) => item._id === mealPlan._id
    );

    if (index !== -1) {
        state.mealPlans[index] = mealPlan;
    } else {
        state.mealPlans.unshift(mealPlan);
    }
};

// ======================================
// MEAL PLAN SLICE
// ======================================

const mealPlanSlice = createSlice({
    name: "mealPlan",
    initialState,

    reducers: {
        clearMealPlanError: (state) => {
            state.error = null;
        },

        clearPublicMealPlanError: (state) => {
            state.publicError = null;
        },

        clearMealPlanSuccess: (state) => {
            state.successMessage = null;
        },

        clearSelectedMealPlan: (state) => {
            state.selectedMealPlan = null;
        },

        resetMealPlanState: () => ({
            ...initialState,
        }),
    },

    extraReducers: (builder) => {
        builder

            // ==================================
            // CREATE MEAL PLAN
            // ==================================

            .addCase(createMealPlan.pending, (state) => {
                state.submitLoading = true;
                state.error = null;
                state.successMessage = null;
            })

            .addCase(createMealPlan.fulfilled, (state, action) => {
                state.submitLoading = false;

                upsertMealPlan(state, action.payload?.mealPlan);

                state.successMessage =
                    action.payload?.message || "Meal plan created successfully.";
            })

            .addCase(createMealPlan.rejected, (state, action) => {
                state.submitLoading = false;
                state.error = action.payload || "Failed to create meal plan.";
            })

            // ==================================
            // FETCH ALL MEAL PLANS - ADMIN
            // ==================================

            .addCase(fetchAllMealPlans.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchAllMealPlans.fulfilled, (state, action) => {
                state.loading = false;
                state.mealPlans = action.payload?.mealPlans || [];
            })

            .addCase(fetchAllMealPlans.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Failed to fetch meal plans.";
            })

            // ==================================
            // FETCH PUBLIC MEAL PLANS
            // ==================================

            .addCase(fetchPublicMealPlans.pending, (state) => {
                state.publicLoading = true;
                state.publicError = null;
            })

            .addCase(fetchPublicMealPlans.fulfilled, (state, action) => {
                state.publicLoading = false;
                state.publicMealPlans = action.payload?.mealPlans || [];
                state.publicError = null;
            })

            .addCase(fetchPublicMealPlans.rejected, (state, action) => {
                state.publicLoading = false;
                state.publicError =
                    action.payload || "Failed to fetch published meal plans.";
            })

            // ==================================
            // FETCH SINGLE MEAL PLAN
            // ==================================

            .addCase(fetchSingleMealPlan.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.selectedMealPlan = null;
            })

            .addCase(fetchSingleMealPlan.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedMealPlan = action.payload?.mealPlan || null;
            })

            .addCase(fetchSingleMealPlan.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Failed to fetch meal plan.";
            })

            // ==================================
            // UPDATE MEAL PLAN
            // ==================================

            .addCase(updateMealPlan.pending, (state) => {
                state.submitLoading = true;
                state.error = null;
                state.successMessage = null;
            })

            .addCase(updateMealPlan.fulfilled, (state, action) => {
                state.submitLoading = false;

                const updatedMealPlan = action.payload?.mealPlan;

                upsertMealPlan(state, updatedMealPlan);

                if (
                    state.selectedMealPlan?._id === updatedMealPlan?._id
                ) {
                    state.selectedMealPlan = updatedMealPlan;
                }

                state.successMessage =
                    action.payload?.message || "Meal plan updated successfully.";
            })

            .addCase(updateMealPlan.rejected, (state, action) => {
                state.submitLoading = false;
                state.error = action.payload || "Failed to update meal plan.";
            })

            // ==================================
            // UPLOAD FOOD IMAGE
            // ==================================

            .addCase(uploadMealPlanImage.pending, (state) => {
                state.imageUploadLoading = true;
                state.error = null;
            })

            .addCase(uploadMealPlanImage.fulfilled, (state) => {
                state.imageUploadLoading = false;
            })

            .addCase(uploadMealPlanImage.rejected, (state, action) => {
                state.imageUploadLoading = false;
                state.error = action.payload || "Failed to upload food image.";
            })

            // ==================================
            // PUBLISH MEAL PLAN
            // ==================================

            .addCase(publishMealPlan.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })

            .addCase(publishMealPlan.fulfilled, (state, action) => {
                state.actionLoading = false;
                upsertMealPlan(state, action.payload?.mealPlan);

                state.successMessage =
                    action.payload?.message || "Meal plan published successfully.";
            })

            .addCase(publishMealPlan.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload || "Failed to publish meal plan.";
            })

            // ==================================
            // UNPUBLISH MEAL PLAN
            // ==================================

            .addCase(unpublishMealPlan.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })

            .addCase(unpublishMealPlan.fulfilled, (state, action) => {
                state.actionLoading = false;
                upsertMealPlan(state, action.payload?.mealPlan);

                state.successMessage =
                    action.payload?.message || "Meal plan unpublished successfully.";
            })

            .addCase(unpublishMealPlan.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload || "Failed to unpublish meal plan.";
            })

            // ==================================
            // ARCHIVE MEAL PLAN
            // ==================================

            .addCase(archiveMealPlan.pending, (state) => {
                state.actionLoading = true;
                state.error = null;
            })

            .addCase(archiveMealPlan.fulfilled, (state, action) => {
                state.actionLoading = false;

                const archivedId = action.payload?.id;

                state.mealPlans = state.mealPlans.filter(
                    (item) => item._id !== archivedId
                );

                if (state.selectedMealPlan?._id === archivedId) {
                    state.selectedMealPlan = null;
                }

                state.successMessage =
                    action.payload?.message || "Meal plan archived successfully.";
            })

            .addCase(archiveMealPlan.rejected, (state, action) => {
                state.actionLoading = false;
                state.error = action.payload || "Failed to archive meal plan.";
            });
    },
});

// ======================================
// EXPORT ACTIONS
// ======================================

export const {
    clearMealPlanError,
    clearPublicMealPlanError,
    clearMealPlanSuccess,
    clearSelectedMealPlan,
    resetMealPlanState,
} = mealPlanSlice.actions;

export default mealPlanSlice.reducer;
