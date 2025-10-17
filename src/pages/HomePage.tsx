import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpenIcon,
  GlobeAltIcon,
  MapIcon,
  ArchiveBoxIcon,
  MagnifyingGlassIcon,
  UsersIcon,
  AcademicCapIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";

const HomePage: React.FC = () => {
  // Images pour le carousel
  const heroImages = [
    '/images/hero/richat.jpg',
    '/images/hero/sahara.jpg',
    '/images/hero/sahara2.jpg',
    '/images/hero/mosque_saudi.jpg',
    '/images/hero/Blanc_a.webp',
    '/images/hero/L\'erg Amatlich.jfif',
    '/images/hero/Les dunes d\'Azougui et de Tergit.jpg'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Rotation automatique des images toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const features = [
    {
      icon: BookOpenIcon,
      title: "Histoire de la Mauritanie",
      description:
        "Explorez les périodes historiques, des origines à nos jours",
      link: "/histoire",
      color: "bg-blue-500",
    },
    {
      icon: UsersIcon,
      title: "Cultures Mauritaniennes",
      description: "Découvrez les différentes cultures et communautés",
      link: "/cultures",
      color: "bg-green-500",
    },
    {
      icon: MapIcon,
      title: "Régions de Mauritanie",
      description: "Géographie et spécificités régionales",
      link: "/regions",
      color: "bg-yellow-500",
    },
    {
      icon: ArchiveBoxIcon,
      title: "Patrimoine Culturel",
      description: "Documents, photos et archives audiovisuelles",
      link: "/patrimoine",
      color: "bg-purple-500",
    },
  ];

  const stats = [
    { label: "Périodes Historiques", value: "5+" },
    { label: "Cultures Documentées", value: "8+" },
    { label: "Régions Couvertes", value: "15" },
    { label: "Documents Archivés", value: "500+" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden">
        {/* Images en arrière-plan avec transition */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            />
          ))}
        </div>
        
        {/* Overlay léger pour la lisibilité du texte */}
        <div className="absolute inset-0 bg-black opacity-20"></div>
        
        {/* Indicateurs de pagination */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentImageIndex 
                  ? 'bg-white' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-in">
              Tarikhna
              <span className="block text-2xl md:text-3xl font-normal mt-2 arabic-text">
                تاريخنا
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto fade-in">
              Plateforme de préservation et valorisation du patrimoine
              mauritanien
            </p>
            <p className="text-lg mb-12 max-w-2xl mx-auto fade-in">
              Documenter l'histoire, les cultures et les spécificités de la
              Mauritanie de manière précise et impartiale, accessible à tous.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
              <Link
                to="/histoire"
                className="bg-white text-[#c8793c] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Explorer l'Histoire
              </Link>
              <Link
                to="/cultures"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#c8793c] transition-colors"
              >
                Découvrir les Cultures
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center slide-in-left">
                <div className="text-3xl md:text-4xl font-bold text-mauritania-green mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explorez Notre Patrimoine
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une plateforme complète pour découvrir et comprendre la richesse
              culturelle de la Mauritanie
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="p-6">
                  <div
                    className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="slide-in-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Tarikhna vise à documenter l'histoire, les cultures et les
                spécificités de la Mauritanie de manière précise et impartiale,
                tout en rendant ce savoir accessible à tous, particulièrement au
                peuple mauritanien.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <AcademicCapIcon className="h-6 w-6 text-mauritania-green" />
                  <span className="text-gray-700">Étudiants et chercheurs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <HeartIcon className="h-6 w-6 text-mauritania-green" />
                  <span className="text-gray-700">Passionnés d'histoire</span>
                </div>
                <div className="flex items-center space-x-3">
                  <GlobeAltIcon className="h-6 w-6 text-mauritania-green" />
                  <span className="text-gray-700">
                    Diaspora et grand public
                  </span>
                </div>
              </div>
            </div>
            <div className="slide-in-right">
              <div className="bg-gradient-to-br from-mauritania-green to-mauritania-gold rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">
                  Contribuez à Tarikhna
                </h3>
                <p className="mb-6">
                  Partagez vos connaissances, documents ou témoignages pour
                  enrichir notre patrimoine commun.
                </p>
                <button className="bg-white text-[#c8793c] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Contribuer Maintenant
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Recherchez dans Notre Base de Données
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Trouvez rapidement des informations sur l'histoire, les cultures,
            les régions et le patrimoine mauritanien
          </p>
          <Link
            to="/recherche"
            className="inline-flex items-center space-x-2 bg-mauritania-green text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-colors"
          >
            <MagnifyingGlassIcon className="h-5 w-5" />
            <span>Commencer la Recherche</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
