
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
// 1. CREATE PACKAGE
// ======================================

export const createPackage = createAsyncThunk(
    'package/createPackage',
    async (packageData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/packages',
                packageData,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                package: data.package || data,
                message: data.message || 'Package created successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to create package.')
            )
        }
    }
)

// ======================================
// 2. FETCH ALL PACKAGES
// ======================================

export const fetchAllPackages = createAsyncThunk(
    'package/fetchAllPackages',
    async (params = {}, { rejectWithValue }) => {
        try {
            const response = await api.get(
                '/packages',
                {
                    params,
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            const packages =
                data.packages ||
                data.data?.packages ||
                (Array.isArray(data) ? data : [])

            return {
                packages,
                message: data.message || 'Packages fetched successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to fetch packages.')
            )
        }
    }
)

// ======================================
// 3. FETCH SINGLE PACKAGE
// ======================================

export const fetchSinglePackage = createAsyncThunk(
    'package/fetchSinglePackage',
    async (slug, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/packages/${slug}`,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                package: data.package || data,
                message: data.message || 'Package fetched successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to fetch package.')
            )
        }
    }
)

// ======================================
// 4. UPDATE PACKAGE
// ======================================

export const updatePackage = createAsyncThunk(
    'package/updatePackage',
    async ({ slug, packageData }, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                `/packages/${slug}`,
                packageData,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                package: data.package || data,
                message: data.message || 'Package updated successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to update package.')
            )
        }
    }
)

// ======================================
// 5. DELETE / DEACTIVATE PACKAGE
// ======================================

export const deletePackage = createAsyncThunk(
    'package/deletePackage',
    async (slug, { rejectWithValue }) => {
        try {
            const response = await api.delete(
                `/packages/${slug}`,
                {
                    withCredentials: true
                }
            )

            const data = getResponseData(response)

            return {
                slug,
                message: data.message || 'Package deactivated successfully.'
            }
        } catch (error) {
            return rejectWithValue(
                getErrorMessage(error, 'Failed to deactivate package.')
            )
        }
    }
)
