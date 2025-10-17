import React from "react";
import { HeartIcon, ShareIcon } from "@heroicons/react/24/outline";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-mauritania-green to-mauritania-gold rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">ت</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Tarikhna</h3>
                <p className="text-sm text-gray-400">تاريخنا</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Plateforme dédiée à la préservation et à la valorisation du
              patrimoine mauritanien. Documenter l'histoire, les cultures et les
              spécificités de la Mauritanie.
            </p>
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <HeartIcon className="h-5 w-5" />
                <span>Partager</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                <ShareIcon className="h-5 w-5" />
                <span>Contribuer</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/histoire"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Histoire
                </a>
              </li>
              <li>
                <a
                  href="/cultures"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Cultures
                </a>
              </li>
              <li>
                <a
                  href="/regions"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Régions
                </a>
              </li>
              <li>
                <a
                  href="/patrimoine"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Patrimoine
                </a>
              </li>
              <li>
                <a
                  href="/contributions"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contributions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">contact@tarikhna.mr</li>
              <li className="text-gray-300">+222 XX XX XX XX</li>
              <li className="text-gray-300">Nouakchott, Mauritanie</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Tarikhna. Tous droits réservés.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Fait avec ❤️ pour le patrimoine mauritanien
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
