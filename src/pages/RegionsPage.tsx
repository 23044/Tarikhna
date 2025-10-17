import React from "react";

const RegionsPage: React.FC = () => {
  const regions = [
    {
      name: "Nouakchott",
      description: "Capitale et plus grande ville",
      image: "/api/placeholder/300/200",
      features: ["Capitale", "Port", "Université"],
    },
    {
      name: "Trarza",
      description: "Région historique et agricole",
      image: "/api/placeholder/300/200",
      features: ["Agriculture", "Histoire", "Culture"],
    },
    {
      name: "Adrar",
      description: "Région montagneuse du nord",
      image: "/api/placeholder/300/200",
      features: ["Montagnes", "Archéologie", "Tourisme"],
    },
    {
      name: "Hodh Ech Chargui",
      description: "Région orientale",
      image: "/api/placeholder/300/200",
      features: ["Frontière", "Commerce", "Culture"],
    },
    {
      name: "Hodh El Gharbi",
      description: "Région occidentale",
      image: "/api/placeholder/300/200",
      features: ["Agriculture", "Élevage", "Traditions"],
    },
    {
      name: "Assaba",
      description: "Région centrale",
      image: "/api/placeholder/300/200",
      features: ["Mines", "Géologie", "Histoire"],
    },
    {
      name: "Gorgol",
      description: "Région fluviale",
      image: "/api/placeholder/300/200",
      features: ["Fleuve", "Agriculture", "Pêche"],
    },
    {
      name: "Guidimaka",
      description: "Région méridionale",
      image: "/api/placeholder/300/200",
      features: ["Frontière", "Culture", "Agriculture"],
    },
    {
      name: "Tiris Zemmour",
      description: "Région désertique",
      image: "/api/placeholder/300/200",
      features: ["Désert", "Mines", "Nomadisme"],
    },
    {
      name: "Inchiri",
      description: "Région côtière",
      image: "/api/placeholder/300/200",
      features: ["Côte", "Pêche", "Port"],
    },
    {
      name: "Tagant",
      description: "Région montagneuse",
      image: "/api/placeholder/300/200",
      features: ["Montagnes", "Culture", "Histoire"],
    },
    {
      name: "Dakhlet Nouadhibou",
      description: "Région portuaire",
      image: "/api/placeholder/300/200",
      features: ["Port", "Pêche", "Industrie"],
    },
    {
      name: "Brakna",
      description: "Région fluviale",
      image: "/api/placeholder/300/200",
      features: ["Fleuve", "Agriculture", "Élevage"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Régions de Mauritanie
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez la géographie, l'histoire et les spécificités culturelles
            de chaque région
          </p>
        </div>

        {/* Map Section */}
        <div className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Carte Interactive
            </h2>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-lg">
                Carte interactive des régions à venir
              </p>
            </div>
          </div>
        </div>

        {/* Regions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regions.map((region, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-r from-mauritania-green to-mauritania-gold flex items-center justify-center">
                <span className="text-white text-lg font-semibold">
                  {region.name}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {region.name}
                </h3>
                <p className="text-gray-600 mb-4">{region.description}</p>
                <div className="flex flex-wrap gap-2">
                  {region.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <button className="mt-4 w-full bg-mauritania-green text-white py-2 rounded-lg hover:bg-green-600 transition-colors">
                  En savoir plus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RegionsPage;
