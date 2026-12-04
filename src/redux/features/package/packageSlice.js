
import { createSlice } from '@reduxjs/toolkit'

import {
    createPackage,
    fetchAllPackages,
    fetchSinglePackage,
    updatePackage,
    deletePackage
} from './packageThunk'

// ===============================
// INITIAL STATE
// ===============================

const initialState = {
    packages: [],
    selectedPackage: null,

    loading: false,
    submitLoading: false,
    deleteLoading: false,

    error: null,
    successMessage: null
}

// ===============================
// HELPER: INSERT OR UPDATE PACKAGE
// ===============================

const upsertPackage = (state, newPackage) => {
    if (!newPackage?._id) return

    const index = state.packages.findIndex(
        (item) => item._id === newPackage._id
    )

    if (index !== -1) {
        state.packages[index] = newPackage
    } else {
        state.packages.unshift(newPackage)
    }
}

// ===============================
// PACKAGE SLICE
// ===============================

const packageSlice = createSlice({
    name: 'package',

    initialState,

    reducers: {

        // -------------------------------
        // CLEAR PACKAGE ERROR
        // -------------------------------

        clearPackageError: (state) => {
            state.error = null
        },

        // -------------------------------
        // CLEAR SUCCESS MESSAGE
        // -------------------------------

        clearPackageSuccess: (state) => {
            state.successMessage = null
        },

        // -------------------------------
        // CLEAR SELECTED PACKAGE
        // -------------------------------

        clearSelectedPackage: (state) => {
            state.selectedPackage = null
        },

        // -------------------------------
        // RESET PACKAGE STATE
        // -------------------------------

        resetPackageState: () => {
            return { ...initialState }
        }
    },

    // ===============================
    // EXTRA REDUCERS
    // ===============================

    extraReducers: (builder) => {

        builder

            // ==================================
            // CREATE PACKAGE
            // ==================================

            .addCase(createPackage.pending, (state) => {
                state.submitLoading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(createPackage.fulfilled, (state, action) => {
                state.submitLoading = false

                const newPackage = action.payload?.package

                if (newPackage?._id) {
                    upsertPackage(state, newPackage)
                }

                state.successMessage =
                    action.payload?.message ||
                    'Package created successfully.'

                state.error = null
            })

            .addCase(createPackage.rejected, (state, action) => {
                state.submitLoading = false

                state.error =
                    action.payload || 'Failed to create package.'
            })

            // ==================================
            // FETCH ALL PACKAGES
            // ==================================

            .addCase(fetchAllPackages.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(fetchAllPackages.fulfilled, (state, action) => {
                state.loading = false

                state.packages = action.payload?.packages || []

                state.error = null
            })

            .addCase(fetchAllPackages.rejected, (state, action) => {
                state.loading = false

                state.error =
                    action.payload || 'Failed to fetch packages.'
            })

            // ==================================
            // FETCH SINGLE PACKAGE
            // ==================================

            .addCase(fetchSinglePackage.pending, (state) => {
                state.loading = true
                state.error = null
                state.selectedPackage = null
            })

            .addCase(fetchSinglePackage.fulfilled, (state, action) => {
                state.loading = false

                state.selectedPackage =
                    action.payload?.package || null

                state.error = null
            })

            .addCase(fetchSinglePackage.rejected, (state, action) => {
                state.loading = false

                state.error =
                    action.payload || 'Failed to fetch package.'
            })

            // ==================================
            // UPDATE PACKAGE
            // ==================================

            .addCase(updatePackage.pending, (state) => {
                state.submitLoading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(updatePackage.fulfilled, (state, action) => {
                state.submitLoading = false

                const updatedPackage = action.payload?.package

                if (updatedPackage?._id) {
                    upsertPackage(state, updatedPackage)
                }

                if (
                    state.selectedPackage?._id &&
                    state.selectedPackage._id === updatedPackage?._id
                ) {
                    state.selectedPackage = updatedPackage
                }

                state.successMessage =
                    action.payload?.message ||
                    'Package updated successfully.'

                state.error = null
            })

            .addCase(updatePackage.rejected, (state, action) => {
                state.submitLoading = false

                state.error =
                    action.payload || 'Failed to update package.'
            })

            // ==================================
            // DELETE / DEACTIVATE PACKAGE
            // ==================================

            .addCase(deletePackage.pending, (state) => {
                state.deleteLoading = true
                state.error = null
                state.successMessage = null
            })

            .addCase(deletePackage.fulfilled, (state, action) => {
                state.deleteLoading = false

                const deletedSlug = action.payload?.slug

                // Soft delete: keep package in the list
                // and mark it inactive.

                state.packages = state.packages.map((item) =>
                    item.slug === deletedSlug
                        ? { ...item, isActive: false }
                        : item
                )

                if (state.selectedPackage?.slug === deletedSlug) {
                    state.selectedPackage = {
                        ...state.selectedPackage,
                        isActive: false
                    }
                }

                state.successMessage =
                    action.payload?.message ||
                    'Package deactivated successfully.'

                state.error = null
            })

            .addCase(deletePackage.rejected, (state, action) => {
                state.deleteLoading = false

                state.error =
                    action.payload || 'Failed to deactivate package.'
            })
    }
})

// ===============================
// EXPORT ACTIONS
// ===============================

export const {
    clearPackageError,
    clearPackageSuccess,
    clearSelectedPackage,
    resetPackageState
} = packageSlice.actions

export default packageSlice.reducer
