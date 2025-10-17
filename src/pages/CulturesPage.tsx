import React, { useState } from "react";

const CulturesPage: React.FC = () => {
  const [selectedCulture, setSelectedCulture] = useState<string | null>(null);

  const cultures = [
    {
      id: "arabe",
      name: "Arabe",
      description: "Culture arabe mauritanienne",
      color: "bg-blue-500",
    },
    {
      id: "berbere",
      name: "Berbère",
      description: "Culture berbère amazighe",
      color: "bg-green-500",
    },
    {
      id: "peul",
      name: "Peul",
      description: "Culture peule",
      color: "bg-yellow-500",
    },
    {
      id: "soninke",
      name: "Soninké",
      description: "Culture soninké",
      color: "bg-red-500",
    },
    {
      id: "wolof",
      name: "Wolof",
      description: "Culture wolof",
      color: "bg-purple-500",
    },
    {
      id: "hassaniya",
      name: "Hassaniya",
      description: "Culture hassaniya",
      color: "bg-indigo-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Cultures Mauritaniennes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez la richesse et la diversité des cultures présentes en
            Mauritanie
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Culture Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Cultures</h2>
              <div className="space-y-3">
                {cultures.map((culture) => (
                  <button
                    key={culture.id}
                    onClick={() => setSelectedCulture(culture.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedCulture === culture.id
                        ? "bg-mauritania-green text-white"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                    }`}
                  >
                    <div className="font-semibold">{culture.name}</div>
                    <div className="text-sm opacity-75">
                      {culture.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Culture Details */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg p-6">
              {selectedCulture ? (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {cultures.find((c) => c.id === selectedCulture)?.name}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Langues
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Histoire et origine des langues
                      </p>
                      <div className="space-y-2">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium">Phrase courante</div>
                          <div className="text-sm text-gray-600">
                            Cliquez pour écouter
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Tribus et Familles
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Présentation des différentes tribus
                      </p>
                      <div className="space-y-2">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium">Tribu principale</div>
                          <div className="text-sm text-gray-600">
                            Description...
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Proverbes et Citations
                      </h3>
                      <div className="space-y-2">
                        <div className="p-3 bg-gray-50 rounded-lg italic">
                          "Proverbe traditionnel..."
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Jeux Traditionnels
                      </h3>
                      <div className="space-y-2">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-medium">Jeu traditionnel</div>
                          <div className="text-sm text-gray-600">
                            Description du jeu...
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">
                    Sélectionnez une culture pour voir les détails
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CulturesPage;
