import type { TopProduct } from "../analyticsType";

interface TopProductsTableProps {
  data: TopProduct[];
  loading?: boolean;
}

function TopProductsTable({ data, loading }: TopProductsTableProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 animate-pulse">
            <div className="w-6 h-6 rounded-full bg-gray-200 flex-shrink-0" />
            <div className="flex-1 h-4 bg-gray-200 rounded" />
            <div className="w-16 h-4 bg-gray-200 rounded" />
            <div className="w-20 h-4 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <p className="text-center text-gray-400 text-sm py-8">
        Không có dữ liệu sản phẩm bán chạy
      </p>
    );
  }

  const maxQty = Math.max(...data.map((p) => p.quantitySold));

  return (
    <div className="space-y-3">
      {data.map((product, index) => (
        <div key={index} className="group">
          <div className="flex items-center gap-3 mb-1">
            {/* Rank badge */}
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                index === 0
                  ? "bg-amber-400 text-white"
                  : index === 1
                  ? "bg-gray-300 text-gray-700"
                  : index === 2
                  ? "bg-orange-300 text-white"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {index + 1}
            </span>
            {/* Name */}
            <span
              className="flex-1 text-sm font-medium text-gray-800 truncate"
              title={product.productName}
            >
              {product.productName}
            </span>
            {/* Qty */}
            <span className="text-xs text-gray-500 whitespace-nowrap flex-shrink-0">
              {product.quantitySold.toLocaleString("vi-VN")} bán
            </span>
            {/* Revenue */}
            <span className="text-sm font-semibold text-primary whitespace-nowrap flex-shrink-0 min-w-[90px] text-right">
              {Number(product.revenue).toLocaleString("vi-VN")}đ
            </span>
          </div>
          {/* Progress bar */}
          <div className="ml-9 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-700"
              style={{
                width: `${maxQty > 0 ? (product.quantitySold / maxQty) * 100 : 0}%`,
                opacity: 1 - index * 0.12,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default TopProductsTable;
