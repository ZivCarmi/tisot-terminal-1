import { useTranslation } from "react-i18next";

const langs = {
  he: { nativeName: "עברית" },
  en: { nativeName: "English" },
};

export function Header() {
  const { t, i18n } = useTranslation();

  const handleLangChange = (lang: "he" | "en") => {
    i18n.changeLanguage(lang);
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-6">
          <div className="flex items-center justify-between mb-4 sm:mb-0">
            <div className="flex-shrink-0">
              <h1 className="text-3xl font-bold text-white">{t("טרמינל 1")}</h1>
              <p className="text-blue-100 text-sm mt-1">
                {t("שדה התעופה בן גוריון - מידע טיסות בזמן אמת")}
              </p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex bg-white/20 rounded-full overflow-hidden border border-white/30">
              {(["he", "en"] as const).map((lang, idx) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLangChange(lang)}
                  className={`px-4 py-2 text-sm font-medium transition-colors focus:outline-none
                    ${
                      i18n.language === lang
                        ? "bg-white text-blue-700 shadow"
                        : "text-white hover:bg-white/30"
                    }
                    ${idx === 0 ? "rounded-s-full" : "rounded-e-full"}
                  `}
                  aria-pressed={i18n.language === lang}
                >
                  {langs[lang].nativeName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
