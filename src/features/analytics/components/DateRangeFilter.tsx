import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { setDateRange } from "../analyticsSlice";
import {
  fetchSummary,
  fetchRevenue,
  fetchOrderStatus,
  fetchTopProducts,
  fetchRecentOrders,
} from "../analyticsThunk";
import type { DatePreset, DateRange } from "../analyticsType";
import { useState } from "react";

function getDateRange(preset: DatePreset): DateRange {
  const today = new Date();
  const fmt = (d: Date) => d.toISOString().split("T")[0];

  switch (preset) {
    case "today": {
      const s = fmt(today);
      return { from: s, to: s };
    }
    case "week": {
      const mon = new Date(today);
      mon.setDate(today.getDate() - today.getDay() + 1);
      return { from: fmt(mon), to: fmt(today) };
    }
    case "month": {
      const first = new Date(today.getFullYear(), today.getMonth(), 1);
      return { from: fmt(first), to: fmt(today) };
    }
    default:
      return { from: fmt(today), to: fmt(today) };
  }
}

interface DateRangeFilterProps {
  onFetch: (range: DateRange) => void;
}

function DateRangeFilter({ onFetch }: DateRangeFilterProps) {
  const dispatch = useAppDispatch();
  const activePreset = useAppSelector((s) => s.analytics.activePreset);
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  const tabs: { label: string; value: DatePreset }[] = [
    { label: "Hôm nay", value: "today" },
    { label: "Tuần này", value: "week" },
    { label: "Tháng này", value: "month" },
  ];

  const handlePreset = (preset: DatePreset) => {
    setShowCustom(false);
    const range = getDateRange(preset);
    dispatch(setDateRange({ range, preset }));
    onFetch(range);
  };

  const handleCustomApply = () => {
    if (!customFrom || !customTo) return;
    const range: DateRange = { from: customFrom, to: customTo };
    dispatch(setDateRange({ range, preset: "custom" }));
    onFetch(range);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex bg-white border border-gray-200 rounded-xl p-1 shadow-sm gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            id={`analytics-filter-${tab.value}`}
            onClick={() => handlePreset(tab.value)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              activePreset === tab.value && !showCustom
                ? "bg-primary text-white shadow-sm"
                : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
        <button
          id="analytics-filter-custom"
          onClick={() => setShowCustom(!showCustom)}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
            activePreset === "custom" || showCustom
              ? "bg-primary text-white shadow-sm"
              : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
          }`}
        >
          Tùy chỉnh…
        </button>
      </div>

      {showCustom && (
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
          <input
            id="analytics-custom-from"
            type="date"
            value={customFrom}
            onChange={(e) => setCustomFrom(e.target.value)}
            className="text-sm border-0 outline-none text-gray-700 bg-transparent"
          />
          <span className="text-gray-400 text-sm">→</span>
          <input
            id="analytics-custom-to"
            type="date"
            value={customTo}
            onChange={(e) => setCustomTo(e.target.value)}
            className="text-sm border-0 outline-none text-gray-700 bg-transparent"
          />
          <button
            id="analytics-custom-apply"
            onClick={handleCustomApply}
            disabled={!customFrom || !customTo}
            className="ml-1 px-3 py-1 bg-primary text-white text-xs font-semibold rounded-lg disabled:opacity-40 hover:opacity-90 transition"
          >
            Áp dụng
          </button>
        </div>
      )}
    </div>
  );
}

export { getDateRange };
export default DateRangeFilter;
