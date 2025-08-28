import { useState } from "react";
import { useArrivals, useDepartures } from "../hooks/useFlights";
import { Header } from "./Header";
import { FlightList } from "./FlightList";
import { useTranslation } from "react-i18next";
import type { TabType } from "../types/tab";

export function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>("departures");
  const { t } = useTranslation();

  const departuresQuery = useDepartures();
  const arrivalsQuery = useArrivals();

  const getCurrentQuery = () => {
    switch (activeTab) {
      case "departures":
        return departuresQuery;
      case "arrivals":
        return arrivalsQuery;
      default:
        return departuresQuery;
    }
  };

  const currentQuery = getCurrentQuery();
  const flights = currentQuery.data || [];
  const isLoading = currentQuery.isLoading;
  const error = currentQuery.error as Error | null;

  const getTabTitle = () => {
    switch (activeTab) {
      case "departures":
        return t("טיסות יוצאות מטרמינל 1");
      case "arrivals":
        return t("טיסות נכנסות לטרמינל 1");
      default:
        return t("טיסות טרמינל 1");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FlightList
          flights={flights}
          isLoading={isLoading}
          error={error}
          title={getTabTitle()}
          isDepartures={activeTab === "departures"}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </main>
    </div>
  );
}
