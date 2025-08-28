import { useTranslation } from "react-i18next";

interface FlightListTableHeadProps {
  isDepartures?: boolean;
}

const FlightListTableHead = ({ isDepartures }: FlightListTableHeadProps) => {
  const { t, i18n } = useTranslation();

  return (
    <thead className="bg-gray-50">
      <tr className={i18n.language === "he" ? "text-right" : "text-left"}>
        <th
          className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider`}
        >
          {t("חברת תעופה")}
        </th>
        <th
          className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider`}
        >
          {t("טיסה")}
        </th>
        <th
          className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider`}
        >
          {isDepartures ? t("יעד") : t("מוצא")}
        </th>
        <th
          className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider`}
        >
          {t("מתוזמן")}
        </th>
        <th
          className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider`}
        >
          {t("פעיל")}
        </th>
        <th
          className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider`}
        >
          {t("סטטוס")}
        </th>
        <th
          className={`px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider`}
        >
          {t("טרמינל")}
        </th>
        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider" />
      </tr>
    </thead>
  );
};

export default FlightListTableHead;
