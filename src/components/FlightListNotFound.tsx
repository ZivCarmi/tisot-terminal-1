import { useTranslation } from "react-i18next";

const FlightListNotFound = () => {
  const { t } = useTranslation();

  return (
    <div className="text-center py-8">
      <div className="text-gray-500 text-lg font-medium mb-2">
        {t("לא נמצאו טיסות")}
      </div>
      <div className="text-gray-400 text-sm">
        {t("אין טיסות מתוזמנות לטרמינל 1 כרגע.")}
      </div>
    </div>
  );
};

export default FlightListNotFound;
