import React, { createContext, useContext, useState, ReactNode } from "react";

export type Language = "fr" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

// Translations
const translations = {
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.history": "Histoire",
    "nav.cultures": "Cultures",
    "nav.regions": "Régions",
    "nav.heritage": "Patrimoine",
    "nav.search": "Recherche",
    "nav.contributions": "Contributions",

    // Homepage
    "home.title": "Tarikhna",
    "home.subtitle": "تاريخنا",
    "home.description":
      "Plateforme de préservation et valorisation du patrimoine mauritanien",
    "home.mission":
      "Documenter l'histoire, les cultures et les spécificités de la Mauritanie de manière précise et impartiale, accessible à tous.",
    "home.explore_history": "Explorer l'Histoire",
    "home.discover_cultures": "Découvrir les Cultures",
    "home.our_mission": "Notre Mission",
    "home.target_audience": "Public Cible",
    "home.students": "Étudiants et chercheurs",
    "home.history_lovers": "Passionnés d'histoire",
    "home.diaspora": "Diaspora et grand public",
    "home.contribute": "Contribuez à Tarikhna",
    "home.contribute_description":
      "Partagez vos connaissances, documents ou témoignages pour enrichir notre patrimoine commun.",
    "home.contribute_now": "Contribuer Maintenant",
    "home.search_database": "Recherchez dans Notre Base de Données",
    "home.search_description":
      "Trouvez rapidement des informations sur l'histoire, les cultures, les régions et le patrimoine mauritanien",
    "home.start_search": "Commencer la Recherche",

    // Common
    "common.loading": "Chargement...",
    "common.error": "Erreur",
    "common.success": "Succès",
    "common.cancel": "Annuler",
    "common.save": "Enregistrer",
    "common.edit": "Modifier",
    "common.delete": "Supprimer",
    "common.view": "Voir",
    "common.read_more": "Lire la suite",
    "common.load_more": "Charger plus",
    "common.search": "Rechercher",
    "common.filter": "Filtrer",
    "common.all": "Tous",
    "common.select": "Sélectionner",
    "common.required": "Requis",
    "common.optional": "Optionnel",

    // Footer
    "footer.description":
      "Plateforme dédiée à la préservation et à la valorisation du patrimoine mauritanien. Documenter l'histoire, les cultures et les spécificités de la Mauritanie.",
    "footer.share": "Partager",
    "footer.contribute": "Contribuer",
    "footer.navigation": "Navigation",
    "footer.contact": "Contact",
    "footer.copyright": "© 2024 Tarikhna. Tous droits réservés.",
    "footer.made_with_love": "Fait avec ❤️ pour le patrimoine mauritanien",
  },
  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.history": "التاريخ",
    "nav.cultures": "الثقافات",
    "nav.regions": "المناطق",
    "nav.heritage": "التراث",
    "nav.search": "البحث",
    "nav.contributions": "المساهمات",

    // Homepage
    "home.title": "Tarikhna",
    "home.subtitle": "تاريخنا",
    "home.description": "منصة للحفاظ على التراث الموريتاني وتثمينه",
    "home.mission":
      "توثيق تاريخ وثقافات وخصوصيات موريتانيا بدقة وحياد، وجعل هذا المعرفة متاحة للجميع.",
    "home.explore_history": "استكشاف التاريخ",
    "home.discover_cultures": "اكتشاف الثقافات",
    "home.our_mission": "مهمتنا",
    "home.target_audience": "الجمهور المستهدف",
    "home.students": "الطلاب والباحثون",
    "home.history_lovers": "محبو التاريخ",
    "home.diaspora": "المهاجرون والجمهور العام",
    "home.contribute": "ساهم في Tarikhna",
    "home.contribute_description":
      "شارك معرفتك أو وثائقك أو شهاداتك لإثراء تراثنا المشترك.",
    "home.contribute_now": "ساهم الآن",
    "home.search_database": "ابحث في قاعدة بياناتنا",
    "home.search_description":
      "ابحث بسرعة عن معلومات حول التاريخ والثقافات والمناطق والتراث الموريتاني",
    "home.start_search": "بدء البحث",

    // Common
    "common.loading": "جاري التحميل...",
    "common.error": "خطأ",
    "common.success": "نجح",
    "common.cancel": "إلغاء",
    "common.save": "حفظ",
    "common.edit": "تعديل",
    "common.delete": "حذف",
    "common.view": "عرض",
    "common.read_more": "اقرأ المزيد",
    "common.load_more": "تحميل المزيد",
    "common.search": "بحث",
    "common.filter": "تصفية",
    "common.all": "الكل",
    "common.select": "اختيار",
    "common.required": "مطلوب",
    "common.optional": "اختياري",

    // Footer
    "footer.description":
      "منصة مخصصة للحفاظ على التراث الموريتاني وتثمينه. توثيق التاريخ والثقافات وخصوصيات موريتانيا.",
    "footer.share": "مشاركة",
    "footer.contribute": "مساهمة",
    "footer.navigation": "التنقل",
    "footer.contact": "اتصل بنا",
    "footer.copyright": "© 2024 Tarikhna. جميع الحقوق محفوظة.",
    "footer.made_with_love": "صُنع بـ ❤️ للتراث الموريتاني",
  },
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>("fr");

  const t = (key: string): string => {
    return (
      translations[language][
        key as keyof (typeof translations)[typeof language]
      ] || key
    );
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
