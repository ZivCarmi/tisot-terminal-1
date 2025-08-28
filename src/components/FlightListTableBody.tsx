import { useState } from "react";
import type { Flight } from "../types/flight";
import { formatFlightTime } from "../utils/dateUtils";
import FlightStatus from "./FlightStatus";
import { useTranslation } from "react-i18next";

interface FlightListTableHeadProps {
  flights: Flight[];
  isDepartures?: boolean;
}

const FlightListTableBody = ({
  flights,
  isDepartures,
}: FlightListTableHeadProps) => {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());
  const { t } = useTranslation();

  const toggleRow = (flightId: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(flightId)) {
      newExpanded.delete(flightId);
    } else {
      newExpanded.add(flightId);
    }
    setExpandedRows(newExpanded);
  };

  return (
    <tbody className="bg-white divide-y divide-gray-100">
      {flights.map((flight) => {
        const isExpanded = expandedRows.has(flight._id);

        return (
          <>
            <tr
              key={flight._id}
              className="hover:bg-blue-50 transition cursor-pointer"
              onClick={() => toggleRow(flight._id)}
            >
              <td className={`px-4 py-3 whitespace-nowrap text-gray-700`}>
                {flight.CHOPERD}
              </td>
              <td
                className={`px-4 py-3 whitespace-nowrap font-semibold text-gray-900`}
              >
                {flight.CHOPER} {flight.CHFLTN}
              </td>
              <td className={`px-4 py-3 whitespace-nowrap text-gray-700`}>
                {isDepartures ? flight.CHLOC1D : t("בן גוריון")}
              </td>
              <td className={`px-4 py-3 whitespace-nowrap text-gray-700`}>
                {formatFlightTime(flight.CHSTOL)}
              </td>
              <td className={`px-4 py-3 whitespace-nowrap text-gray-700`}>
                {formatFlightTime(flight.CHPTOL)}
              </td>
              <FlightStatus status={flight.CHRMINE} />
              <td className={`px-4 py-3 whitespace-nowrap text-gray-500`}>
                {flight.CHTERM}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-center">
                <span
                  className={`inline-block transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </td>
            </tr>
            {isExpanded && (
              <tr key={`${flight._id}-details`} className="bg-gray-50">
                <td colSpan={8} className="px-4 py-3">
                  <div className={`flex gap-4 text-sm`}>
                    <div className="flex-1">
                      <span className="font-medium text-gray-700">
                        {t("דלפק צ'ק-אין:")}
                      </span>
                      <span className={`ms-2 text-gray-600`}>
                        {flight.CHCINT || t("לא צוין")}
                      </span>
                    </div>
                    <div className="flex-1">
                      <span className="font-medium text-gray-700">
                        {t("אזור צ'ק-אין:")}
                      </span>
                      <span className="ms-2 text-gray-600">
                        {flight.CHCKZN || t("לא צוין")}
                      </span>
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </>
        );
      })}
    </tbody>
  );
};

export default FlightListTableBody;
