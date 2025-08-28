import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppContent } from "./components/AppContent";
import "./i18n";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
  },
});

const rtlLanguages = ["ar", "he"];

function App() {
  const { i18n } = useTranslation();

  function setPageDirection(lang: string) {
    const dir = rtlLanguages.includes(lang) ? "rtl" : "ltr";
    document.documentElement.dir = dir;
  }

  useEffect(() => {
    setPageDirection(i18n.language);

    i18n.on("languageChanged", (lng) => {
      setPageDirection(lng);
    });

    return () => {
      i18n.off("languageChanged");
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
