import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  // debug: true,
  interpolation: { escapeValue: false },
  fallbackLng: "he",
  resources: {
    he: {
      translation: {},
    },
    en: {
      translation: {
        "טרמינל 1": "Terminal 1",
        "שדה התעופה בן גוריון - מידע טיסות בזמן אמת":
          "Ben Gurion Airport - Real-time flight information",
        "טיסות יוצאות": "Departures",
        "טיסות נכנסות": "Arrivals",
        "טיסות יוצאות מטרמינל 1": "Departures from Terminal 1",
        "טיסות נכנסות לטרמינל 1": "Arrivals to Terminal 1",
        "טיסות טרמינל 1": "Terminal 1 Flights",
        "שגיאה בטעינת טיסות": "Error loading flights",
        "נסה שוב": "Try Again",
        "לא נמצאו טיסות": "No flights found",
        "אין טיסות מתוזמנות לטרמינל 1 כרגע.":
          "There are currently no scheduled flights for Terminal 1.",
        "חברת תעופה": "Airline",
        טיסה: "Flight",
        יעד: "Destination",
        מוצא: "Origin",
        מתוזמן: "Scheduled",
        פעיל: "Actual",
        סטטוס: "Status",
        טרמינל: "Terminal",
        "בן גוריון": "Ben Gurion",
        "דלפק צ'ק-אין:": "Check-in counter:",
        "אזור צ'ק-אין:": "Check-in area:",
        "לא צוין": "Not specified",
      },
    },
  },
});

export default i18n;
