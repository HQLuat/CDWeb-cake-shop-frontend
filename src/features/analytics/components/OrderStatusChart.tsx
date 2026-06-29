import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import type { OrderStatusStats } from "../analyticsType";
import { STATUS_LABEL } from "../../order/orderConstants";
import type { OrderStatus } from "../../order/orderType";

interface OrderStatusChartProps {
  data: OrderStatusStats[];
  loading?: boolean;
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: "#f59e0b",
  CONFIRMED: "#3b82f6",
  SHIPPING: "#6366f1",
  COMPLETED: "#10b981",
  CANCELLED: "#9ca3af",
};

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name: string; value: number; payload: { status: string } }[];
}) {
  if (active && payload && payload.length) {
    const { name, value } = payload[0];
    return (
      <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-xs shadow-lg">
        <p className="font-semibold">{name}</p>
        <p>
          Số đơn: <span className="font-bold">{value}</span>
        </p>
      </div>
    );
  }
  return null;
}

function OrderStatusChart({ data, loading }: OrderStatusChartProps) {
  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-40 h-40 rounded-full bg-gray-200 animate-pulse" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-400 text-sm">
        Không có dữ liệu đơn hàng
      </div>
    );
  }

  const chartData = data.map((d) => ({
    name: STATUS_LABEL[d.status as OrderStatus] ?? d.status,
    value: d.count,
    status: d.status,
  }));

  return (
    <ResponsiveContainer width="100%" height={256}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="45%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={3}
          dataKey="value"
        >
          {chartData.map((entry) => (
            <Cell
              key={entry.status}
              fill={STATUS_COLORS[entry.status] ?? "#cbd5e1"}
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default OrderStatusChart;
