
import { createSlice } from "@reduxjs/toolkit";
import { fetchAdminTodayMeals } from "./adminTodayMealsThunk";

const initialState = {
    meals: {
        date: null,
        timezone: "Asia/Kolkata",
        totalSubscriptions: 0,
        skippedSubscriptions: 0,
        lunch: {
            total: 0,
            veg: 0,
            nonVeg: 0,
        },
        dinner: {
            total: 0,
            veg: 0,
            nonVeg: 0,
        },
        totalMeals: 0,
    },

    loading: false,
    error: null,
};

const adminTodayMealsSlice = createSlice({
    name: "adminTodayMeals",
    initialState,

    reducers: {
        clearTodayMealsError: (state) => {
            state.error = null;
        },

        resetTodayMeals: () => initialState,
    },

    extraReducers: (builder) => {
        builder
            // Pending
            .addCase(fetchAdminTodayMeals.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // Fulfilled
            .addCase(fetchAdminTodayMeals.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;

                const data = action.payload || {};

                state.meals = {
                    date: data.date || null,
                    timezone: data.timezone || "Asia/Kolkata",

                    totalSubscriptions: data.totalSubscriptions ?? 0,
                    skippedSubscriptions: data.skippedSubscriptions ?? 0,

                    lunch: {
                        total: data.lunch?.total ?? 0,
                        veg: data.lunch?.veg ?? 0,
                        nonVeg: data.lunch?.nonVeg ?? 0,
                    },

                    dinner: {
                        total: data.dinner?.total ?? 0,
                        veg: data.dinner?.veg ?? 0,
                        nonVeg: data.dinner?.nonVeg ?? 0,
                    },

                    totalMeals: data.totalMeals ?? 0,
                };
            })

            // Rejected
            .addCase(fetchAdminTodayMeals.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.payload || "Unable to fetch today's meals";
            });
    },
});

export const {
    clearTodayMealsError,
    resetTodayMeals,
} = adminTodayMealsSlice.actions;

export default adminTodayMealsSlice.reducer;
