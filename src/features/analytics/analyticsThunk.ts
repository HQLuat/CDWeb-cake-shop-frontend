import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import axiosClient from "../../api/axiosClient";
import type {
  SummaryStats,
  RevenueByDate,
  OrderStatusStats,
  TopProduct,
  DateRange,
} from "./analyticsType";
import type { OrderDTO } from "../order/orderType";

// ─── FETCH SUMMARY ────────────────────────────────────────────────────────────
export const fetchSummary = createAsyncThunk<
  SummaryStats,
  DateRange,
  { rejectValue: string }
>("analytics/fetchSummary", async ({ from, to }, { rejectWithValue }) => {
  try {
    const res = await axiosClient.get<{ data: SummaryStats }>(
      `/admin/analytics/summary?from=${from}&to=${to}`
    );
    return res.data.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response)
      return rejectWithValue(error.response.data?.message || "Lỗi tải summary.");
    return rejectWithValue("Lỗi kết nối máy chủ!");
  }
});

// ─── FETCH REVENUE ────────────────────────────────────────────────────────────
export const fetchRevenue = createAsyncThunk<
  RevenueByDate[],
  DateRange,
  { rejectValue: string }
>("analytics/fetchRevenue", async ({ from, to }, { rejectWithValue }) => {
  try {
    const res = await axiosClient.get<{ data: RevenueByDate[] }>(
      `/admin/analytics/revenue?from=${from}&to=${to}`
    );
    return res.data.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response)
      return rejectWithValue(error.response.data?.message || "Lỗi tải doanh thu.");
    return rejectWithValue("Lỗi kết nối máy chủ!");
  }
});

// ─── FETCH ORDER STATUS ───────────────────────────────────────────────────────
export const fetchOrderStatus = createAsyncThunk<
  OrderStatusStats[],
  DateRange,
  { rejectValue: string }
>("analytics/fetchOrderStatus", async ({ from, to }, { rejectWithValue }) => {
  try {
    const res = await axiosClient.get<{ data: OrderStatusStats[] }>(
      `/admin/analytics/order-status?from=${from}&to=${to}`
    );
    return res.data.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response)
      return rejectWithValue(error.response.data?.message || "Lỗi tải trạng thái đơn.");
    return rejectWithValue("Lỗi kết nối máy chủ!");
  }
});

// ─── FETCH TOP PRODUCTS ───────────────────────────────────────────────────────
export const fetchTopProducts = createAsyncThunk<
  TopProduct[],
  DateRange,
  { rejectValue: string }
>("analytics/fetchTopProducts", async ({ from, to }, { rejectWithValue }) => {
  try {
    const res = await axiosClient.get<{ data: TopProduct[] }>(
      `/admin/analytics/top-products?from=${from}&to=${to}`
    );
    return res.data.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response)
      return rejectWithValue(error.response.data?.message || "Lỗi tải top sản phẩm.");
    return rejectWithValue("Lỗi kết nối máy chủ!");
  }
});

// ─── FETCH RECENT ORDERS ──────────────────────────────────────────────────────
export const fetchRecentOrders = createAsyncThunk<
  OrderDTO[],
  void,
  { rejectValue: string }
>("analytics/fetchRecentOrders", async (_, { rejectWithValue }) => {
  try {
    const res = await axiosClient.get<{ data: OrderDTO[] }>(
      `/admin/analytics/recent-orders`
    );
    return res.data.data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error) && error.response)
      return rejectWithValue(error.response.data?.message || "Lỗi tải đơn hàng gần đây.");
    return rejectWithValue("Lỗi kết nối máy chủ!");
  }
});
