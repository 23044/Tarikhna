import React from "react";
import { GlobeAltIcon } from "@heroicons/react/24/outline";
import { useLanguage } from "../hooks/useLanguage";

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const languages = [
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "ar", name: "العربية", flag: "🇲🇷" },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "fr" ? "ar" : "fr");
  };

  const currentLanguage = languages.find((lang) => lang.code === language);

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-mauritania-green hover:bg-gray-50 transition-colors"
    >
      <GlobeAltIcon className="h-4 w-4" />
      <span className="text-lg">{currentLanguage?.flag}</span>
      <span className="hidden sm:block">{currentLanguage?.name}</span>
    </button>
  );
};

export { LanguageSwitcher };
