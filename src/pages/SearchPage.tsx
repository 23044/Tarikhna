import React, { useState } from "react";
import { MagnifyingGlassIcon, FunnelIcon } from "@heroicons/react/24/outline";

const SearchPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    // Simulate search delay
    setTimeout(() => {
      setSearchResults([
        {
          id: 1,
          title: "Histoire de la Mauritanie coloniale",
          type: "Histoire",
          description:
            "Document sur la période coloniale française en Mauritanie",
          url: "/histoire/colonisation",
        },
        {
          id: 2,
          title: "Culture arabe mauritanienne",
          type: "Culture",
          description: "Présentation de la culture arabe en Mauritanie",
          url: "/cultures/arabe",
        },
        {
          id: 3,
          title: "Région de Trarza",
          type: "Géographie",
          description:
            "Description géographique et historique de la région de Trarza",
          url: "/regions/trarza",
        },
      ]);
      setIsSearching(false);
    }, 1000);
  };

  const searchCategories = [
    { name: "Histoire", count: 150 },
    { name: "Cultures", count: 80 },
    { name: "Régions", count: 13 },
    { name: "Patrimoine", count: 200 },
    { name: "Personnages", count: 45 },
    { name: "Événements", count: 120 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Recherche Avancée
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trouvez rapidement des informations sur l'histoire, les cultures et
            le patrimoine mauritanien
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-4xl mx-auto mb-12">
          <form onSubmit={handleSearch} className="relative">
            <div className="flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par mots-clés, noms, dates ou sujets..."
                className="flex-1 px-6 py-4 text-lg border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
              />
              <button
                type="submit"
                disabled={isSearching}
                className="px-8 py-4 bg-mauritania-green text-white rounded-r-lg hover:bg-green-600 transition-colors disabled:opacity-50"
              >
                {isSearching ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <MagnifyingGlassIcon className="h-5 w-5" />
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Search Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Catégories
              </h3>
              <div className="space-y-2">
                {searchCategories.map((category, index) => (
                  <button
                    key={index}
                    className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">
                        {category.name}
                      </span>
                      <span className="text-sm text-gray-500">
                        {category.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Advanced Filters */}
            <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Filtres Avancés
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de contenu
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Tous les types</option>
                    <option>Articles</option>
                    <option>Documents</option>
                    <option>Images</option>
                    <option>Vidéos</option>
                    <option>Audio</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Période
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Toutes les périodes</option>
                    <option>Antiquité</option>
                    <option>Moyen Âge</option>
                    <option>Période coloniale</option>
                    <option>Post-indépendance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Langue
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Toutes les langues</option>
                    <option>Français</option>
                    <option>Arabe</option>
                    <option>Hassaniya</option>
                    <option>Wolof</option>
                  </select>
                </div>
                <button className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                  <FunnelIcon className="h-4 w-4 inline mr-2" />
                  Appliquer les filtres
                </button>
              </div>
            </div>
          </div>

          {/* Search Results */}
          <div className="lg:col-span-3">
            {searchResults.length > 0 ? (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Résultats de recherche ({searchResults.length})
                  </h2>
                  <div className="text-sm text-gray-500">
                    Pour "{searchQuery}"
                  </div>
                </div>
                {searchResults.map((result) => (
                  <div
                    key={result.id}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {result.title}
                      </h3>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        {result.type}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{result.description}</p>
                    <a
                      href={result.url}
                      className="text-mauritania-green hover:text-green-600 font-medium"
                    >
                      Lire la suite →
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <MagnifyingGlassIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Commencez votre recherche
                </h3>
                <p className="text-gray-600">
                  Utilisez la barre de recherche ci-dessus pour trouver des
                  informations sur l'histoire, les cultures et le patrimoine
                  mauritanien.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
