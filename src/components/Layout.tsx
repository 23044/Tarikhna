import React, { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useLanguage } from "../hooks/useLanguage";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { language } = useLanguage();

  return (
    <div
      className="min-h-screen bg-gray-50 flex flex-col"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
