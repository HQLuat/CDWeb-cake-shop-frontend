import type { OrderDTO } from "../order/orderType";

// ==================== DATE RANGE ====================
export interface DateRange {
  from: string; // "yyyy-MM-dd"
  to: string;   // "yyyy-MM-dd"
}

export type DatePreset = "today" | "week" | "month" | "custom";

// ==================== SUMMARY STATS ====================
export interface SummaryStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  newCustomers: number;
  orderChange: number;
  revenueChange: number;
  pendingChange: number;
  customerChange: number;
}

// ==================== REVENUE BY DATE ====================
export interface RevenueByDate {
  date: string;       // "yyyy-MM-dd"
  revenue: number;
}

// ==================== ORDER STATUS STATS ====================
export interface OrderStatusStats {
  status: string;
  count: number;
}

// ==================== TOP PRODUCT ====================
export interface TopProduct {
  productName: string;
  quantitySold: number;
  revenue: number;
}

// ==================== ANALYTICS STATE ====================
export interface AnalyticsState {
  summary: SummaryStats | null;
  revenue: RevenueByDate[];
  orderStatus: OrderStatusStats[];
  topProducts: TopProduct[];
  recentOrders: OrderDTO[];
  dateRange: DateRange;
  activePreset: DatePreset;
  loadingSummary: boolean;
  loadingRevenue: boolean;
  loadingStatus: boolean;
  loadingProducts: boolean;
  loadingRecent: boolean;
  error: string | null;
}
