import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "../hooks/useLanguage";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const navigation = [
    { name: t("nav.home"), href: "/", current: location.pathname === "/" },
    {
      name: t("nav.history"),
      href: "/histoire",
      current: location.pathname === "/histoire",
    },
    {
      name: t("nav.cultures"),
      href: "/cultures",
      current: location.pathname === "/cultures",
    },
    {
      name: t("nav.regions"),
      href: "/regions",
      current: location.pathname === "/regions",
    },
    {
      name: t("nav.heritage"),
      href: "/patrimoine",
      current: location.pathname === "/patrimoine",
    },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-mauritania-green to-mauritania-gold rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">ت</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Tarikhna</h1>
                <p className="text-xs text-gray-600">تاريخنا</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  item.current
                    ? "text-mauritania-green bg-green-50"
                    : "text-gray-700 hover:text-mauritania-green hover:bg-gray-50"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <Link
              to="/recherche"
              className="p-2 text-gray-600 hover:text-mauritania-green transition-colors"
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-mauritania-green transition-colors"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 rounded-lg mt-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    item.current
                      ? "text-mauritania-green bg-green-100"
                      : "text-gray-700 hover:text-mauritania-green hover:bg-gray-100"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
