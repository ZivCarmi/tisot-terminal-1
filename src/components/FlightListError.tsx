import { useTranslation } from "react-i18next";

const FlightListError = ({ error }: { error: Error }) => {
  const { t } = useTranslation();

  return (
    <div className="text-center py-8">
      <div className="text-red-500 text-lg font-medium mb-2">
        {t("שגיאה בטעינת טיסות")}
      </div>
      <div className="text-gray-600 text-sm">{error.message}</div>
      <button
        onClick={() => window.location.reload()}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
      >
        {t("נסה שוב")}
      </button>
    </div>
  );
};
export default FlightListError;
