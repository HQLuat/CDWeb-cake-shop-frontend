import { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingBag,
  faDollarSign,
  faClock,
  faUserPlus,
  faChartArea,
  faBoxOpen,
} from "@fortawesome/free-solid-svg-icons";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchSummary,
  fetchRevenue,
  fetchOrderStatus,
  fetchTopProducts,
  fetchRecentOrders,
} from "../../features/analytics/analyticsThunk";
import { setDateRange } from "../../features/analytics/analyticsSlice";
import type { DateRange } from "../../features/analytics/analyticsType";
import DateRangeFilter, {
  getDateRange,
} from "../../features/analytics/components/DateRangeFilter";
import SummaryCard from "../../features/analytics/components/SummaryCard";
import RevenueChart from "../../features/analytics/components/RevenueChart";
import OrderStatusChart from "../../features/analytics/components/OrderStatusChart";
import TopProductsTable from "../../features/analytics/components/TopProductsTable";
import RecentOrdersTable from "../../features/analytics/components/RecentOrdersTable";

function Dashboard() {
  const dispatch = useAppDispatch();
  const {
    summary,
    revenue,
    orderStatus,
    topProducts,
    recentOrders,
    loadingSummary,
    loadingRevenue,
    loadingStatus,
    loadingProducts,
    loadingRecent,
  } = useAppSelector((s) => s.analytics);

  // Fetch all data with given date range
  const fetchAll = (range: DateRange) => {
    dispatch(fetchSummary(range));
    dispatch(fetchRevenue(range));
    dispatch(fetchOrderStatus(range));
    dispatch(fetchTopProducts(range));
    dispatch(fetchRecentOrders());
  };

  // On mount: default to "tuần này"
  useEffect(() => {
    const range = getDateRange("week");
    dispatch(setDateRange({ range, preset: "week" }));
    fetchAll(range);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatRevenue = (v: number | undefined) =>
    v !== undefined
      ? `${Number(v).toLocaleString("vi-VN")}đ`
      : "—";

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 font-lora">
          Thống Kê Kinh Doanh
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Tổng quan tình hình hoạt động và doanh thu của cửa hàng.
        </p>
      </div>

      {/* Date Range Filter */}
      <div className="mb-6">
        <DateRangeFilter onFetch={fetchAll} />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SummaryCard
          title="Tổng đơn hàng"
          value={
            loadingSummary || !summary
              ? "—"
              : summary.totalOrders.toLocaleString("vi-VN")
          }
          icon={faShoppingBag}
          change={summary?.orderChange ?? 0}
          iconBg="bg-blue-500"
          loading={loadingSummary}
        />
        <SummaryCard
          title="Doanh thu"
          value={loadingSummary || !summary ? "—" : formatRevenue(summary.totalRevenue)}
          icon={faDollarSign}
          change={summary?.revenueChange ?? 0}
          iconBg="bg-emerald-500"
          loading={loadingSummary}
        />
        <SummaryCard
          title="Đơn chờ xử lý"
          value={
            loadingSummary || !summary
              ? "—"
              : summary.pendingOrders.toLocaleString("vi-VN")
          }
          icon={faClock}
          change={summary?.pendingChange ?? 0}
          iconBg="bg-amber-500"
          loading={loadingSummary}
        />
        <SummaryCard
          title="Khách hàng mới"
          value={
            loadingSummary || !summary
              ? "—"
              : summary.newCustomers.toLocaleString("vi-VN")
          }
          icon={faUserPlus}
          change={summary?.customerChange ?? 0}
          iconBg="bg-purple-500"
          loading={loadingSummary}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* Revenue Area Chart – 2/3 width */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <FontAwesomeIcon icon={faChartArea} className="text-primary" />
            <h3 className="text-base font-bold text-gray-800">
              Doanh Thu Theo Ngày
            </h3>
          </div>
          <RevenueChart data={revenue} loading={loadingRevenue} />
        </div>

        {/* Order Status Pie Chart – 1/3 width */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-base font-bold text-gray-800 mb-5">
            Trạng Thái Đơn Hàng
          </h3>
          <OrderStatusChart data={orderStatus} loading={loadingStatus} />
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Products */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-5">
            <FontAwesomeIcon icon={faBoxOpen} className="text-primary" />
            <h3 className="text-base font-bold text-gray-800">
              Sản Phẩm Bán Chạy
            </h3>
          </div>
          <TopProductsTable data={topProducts} loading={loadingProducts} />
        </div>

        {/* Recent Orders */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-base font-bold text-gray-800 mb-5">
            Đơn Hàng Mới Nhất
          </h3>
          <RecentOrdersTable data={recentOrders} loading={loadingRecent} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;