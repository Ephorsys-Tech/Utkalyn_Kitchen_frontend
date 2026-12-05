
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchAdminTodayMeals = createAsyncThunk(
  "adminTodayMeals/fetchAdminTodayMeals",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/admin/today-meals", {
        withCredentials: true,
      });

      return response?.data?.data || {};
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch today's meals"
      );
    }
  }
);
