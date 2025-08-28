import { useTranslation } from "react-i18next";
import type { Flight } from "../types/flight";
import type { TabType } from "../types/tab";
import FlightListError from "./FlightListError";
import FlightListNotFound from "./FlightListNotFound";
import FlightListSkeleton from "./FlightListSkeleton";
import FlightListTableBody from "./FlightListTableBody";
import FlightListTableHead from "./FlightListTableHead";
import FlightTypeTabs from "./FlightTypeTabs";

interface FlightListProps {
  flights: Flight[];
  isLoading: boolean;
  error: Error | null;
  title?: string;
  isDepartures?: boolean;
  activeTab: string;
  onTabChange: (tab: TabType) => void;
}

export function FlightList({
  flights,
  isLoading,
  error,
  title,
  isDepartures = true,
  activeTab,
  onTabChange,
}: FlightListProps) {
  const { t, i18n } = useTranslation();

  // Sort flights by scheduled time (CHSTOL)
  const sortedFlights = [...flights].sort((a, b) => {
    const aTime = new Date(a.CHSTOL).getTime();
    const bTime = new Date(b.CHSTOL).getTime();
    return aTime - bTime;
  });

  if (isLoading) {
    return <FlightListSkeleton title={title} />;
  }

  if (error) {
    return <FlightListError error={error} />;
  }

  if (sortedFlights.length === 0) {
    return <FlightListNotFound />;
  }

  return (
    <div className="overflow-x-auto rounded-lg shadow bg-white">
      <div
        className={`flex items-center justify-between p-4 ${
          i18n.language === "he" ? "flex-row" : ""
        }`}
      >
        {title && (
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        )}
        <div className="flex space-x-1 bg-white/10 backdrop-blur-sm rounded-xl p-1">
          <FlightTypeTabs activeTab={activeTab} onTabChange={onTabChange} />
        </div>
      </div>
      <table className="min-w-full divide-y divide-gray-200">
        <FlightListTableHead isDepartures={isDepartures} />
        <FlightListTableBody
          flights={sortedFlights}
          isDepartures={isDepartures}
        />
      </table>
    </div>
  );
}
