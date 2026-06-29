import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AnalyticsState, DateRange, DatePreset } from "./analyticsType";
import {
  fetchSummary,
  fetchRevenue,
  fetchOrderStatus,
  fetchTopProducts,
  fetchRecentOrders,
} from "./analyticsThunk";

const initialState: AnalyticsState = {
  summary: null,
  revenue: [],
  orderStatus: [],
  topProducts: [],
  recentOrders: [],
  dateRange: { from: "", to: "" },
  activePreset: "week",
  loadingSummary: false,
  loadingRevenue: false,
  loadingStatus: false,
  loadingProducts: false,
  loadingRecent: false,
  error: null,
};

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {
    setDateRange: (
      state,
      action: PayloadAction<{ range: DateRange; preset: DatePreset }>
    ) => {
      state.dateRange = action.payload.range;
      state.activePreset = action.payload.preset;
    },
  },
  extraReducers: (builder) => {
    builder
      // ─── SUMMARY ──────────────────────────────────────────────────────
      .addCase(fetchSummary.pending, (state) => {
        state.loadingSummary = true;
        state.error = null;
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.loadingSummary = false;
        state.summary = action.payload;
      })
      .addCase(fetchSummary.rejected, (state, action) => {
        state.loadingSummary = false;
        state.error = action.payload ?? "Lỗi tải summary.";
      })

      // ─── REVENUE ──────────────────────────────────────────────────────
      .addCase(fetchRevenue.pending, (state) => {
        state.loadingRevenue = true;
      })
      .addCase(fetchRevenue.fulfilled, (state, action) => {
        state.loadingRevenue = false;
        state.revenue = action.payload;
      })
      .addCase(fetchRevenue.rejected, (state) => {
        state.loadingRevenue = false;
      })

      // ─── ORDER STATUS ─────────────────────────────────────────────────
      .addCase(fetchOrderStatus.pending, (state) => {
        state.loadingStatus = true;
      })
      .addCase(fetchOrderStatus.fulfilled, (state, action) => {
        state.loadingStatus = false;
        state.orderStatus = action.payload;
      })
      .addCase(fetchOrderStatus.rejected, (state) => {
        state.loadingStatus = false;
      })

      // ─── TOP PRODUCTS ─────────────────────────────────────────────────
      .addCase(fetchTopProducts.pending, (state) => {
        state.loadingProducts = true;
      })
      .addCase(fetchTopProducts.fulfilled, (state, action) => {
        state.loadingProducts = false;
        state.topProducts = action.payload;
      })
      .addCase(fetchTopProducts.rejected, (state) => {
        state.loadingProducts = false;
      })

      // ─── RECENT ORDERS ────────────────────────────────────────────────
      .addCase(fetchRecentOrders.pending, (state) => {
        state.loadingRecent = true;
      })
      .addCase(fetchRecentOrders.fulfilled, (state, action) => {
        state.loadingRecent = false;
        state.recentOrders = action.payload;
      })
      .addCase(fetchRecentOrders.rejected, (state) => {
        state.loadingRecent = false;
      });
  },
});

export const { setDateRange } = analyticsSlice.actions;
export default analyticsSlice.reducer;
