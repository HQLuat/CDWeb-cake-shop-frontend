import { Link } from "react-router-dom";
import type { OrderDTO } from "../../order/orderType";
import OrderStatusBadge from "../../order/components/OrderStatusBadge";
import { formatDate, formatCurrency } from "../../order/orderConstants";

interface RecentOrdersTableProps {
  data: OrderDTO[];
  loading?: boolean;
}

function RecentOrdersTable({ data, loading }: RecentOrdersTableProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl animate-pulse"
          >
            <div className="w-16 h-3 bg-gray-200 rounded" />
            <div className="flex-1 h-3 bg-gray-200 rounded" />
            <div className="w-20 h-3 bg-gray-200 rounded" />
            <div className="w-20 h-5 bg-gray-200 rounded-full" />
            <div className="w-16 h-3 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <p className="text-center text-gray-400 text-sm py-8">
        Chưa có đơn hàng nào
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {data.map((order) => (
        <div
          key={order.id}
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
        >
          {/* Order ID */}
          <span className="text-xs font-mono text-gray-500 w-14 flex-shrink-0">
            #{order.id}
          </span>

          {/* Customer */}
          <span className="flex-1 text-sm font-medium text-gray-800 truncate min-w-0">
            {order.username}
          </span>

          {/* Amount */}
          <span className="text-sm font-semibold text-gray-800 whitespace-nowrap flex-shrink-0">
            {formatCurrency(order.totalAmount)}
          </span>

          {/* Status badge */}
          <div className="flex-shrink-0">
            <OrderStatusBadge status={order.orderStatus} />
          </div>

          {/* Date */}
          <span className="text-xs text-gray-400 w-20 text-right flex-shrink-0">
            {formatDate(order.createdAt)}
          </span>
        </div>
      ))}

      {/* View all link */}
      <div className="pt-2 border-t border-gray-100">
        <Link
          to="/admin/orders"
          id="analytics-view-all-orders"
          className="flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Xem tất cả đơn hàng →
        </Link>
      </div>
    </div>
  );
}

export default RecentOrdersTable;
