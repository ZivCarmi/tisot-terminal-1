import { useTranslation } from "react-i18next";
import type { TabType } from "../types/tab";

interface FlightTypeTabsProps {
  activeTab: string;
  onTabChange: (tab: TabType) => void;
}

const FlightTypeTabs = ({ activeTab, onTabChange }: FlightTypeTabsProps) => {
  const { t } = useTranslation();

  const tabs = [
    {
      id: "departures",
      label: t("טיסות יוצאות"),
      icon: "🛫",
    },
    {
      id: "arrivals",
      label: t("טיסות נכנסות"),
      icon: "🛬",
    },
  ] as const;

  return tabs.map((tab) => (
    <button
      key={tab.id}
      onClick={() => onTabChange(tab.id)}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
        activeTab === tab.id
          ? "bg-white text-blue-700 shadow-lg transform scale-105"
          : "text-blue-500 hover:text-blue-700 hover:bg-white/10"
      }`}
    >
      <span className="text-lg">{tab.icon}</span>
      <span className="hidden sm:inline">{tab.label}</span>
    </button>
  ));
};

export default FlightTypeTabs;
