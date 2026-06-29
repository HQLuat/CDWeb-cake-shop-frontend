import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faArrowUp, faArrowDown, faMinus } from "@fortawesome/free-solid-svg-icons";

interface SummaryCardProps {
  title: string;
  value: string;
  icon: IconDefinition;
  change: number;
  iconBg: string;       // tailwind bg class e.g. "bg-blue-500"
  loading?: boolean;
}

function SummaryCard({ title, value, icon, change, iconBg, loading }: SummaryCardProps) {
  const isPositive = change > 0;
  const isNeutral = change === 0;

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="space-y-3">
            <div className="h-3 w-24 bg-gray-200 rounded" />
            <div className="h-7 w-32 bg-gray-200 rounded" />
            <div className="h-3 w-20 bg-gray-200 rounded" />
          </div>
          <div className="w-12 h-12 rounded-xl bg-gray-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-400 font-medium">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800 mt-1">{value}</h3>
        <span
          className={`text-xs font-semibold flex items-center gap-1 mt-2 ${
            isNeutral
              ? "text-gray-400"
              : isPositive
              ? "text-emerald-600"
              : "text-red-500"
          }`}
        >
          <FontAwesomeIcon
            icon={isNeutral ? faMinus : isPositive ? faArrowUp : faArrowDown}
            size="xs"
          />
          {Math.abs(change).toFixed(1)}%{" "}
          <span className="text-gray-400 font-normal">so với kỳ trước</span>
        </span>
      </div>
      <div
        className={`w-12 h-12 rounded-xl ${iconBg} text-white flex items-center justify-center text-lg shadow-sm flex-shrink-0`}
      >
        <FontAwesomeIcon icon={icon} />
      </div>
    </div>
  );
}

export default SummaryCard;
