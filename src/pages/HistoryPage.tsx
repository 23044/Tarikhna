import React from "react";

const HistoryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Histoire de la Mauritanie
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explorez l'histoire riche et complexe de la Mauritanie à travers les
            âges
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Chronologie Interactive
              </h2>
              <div className="space-y-6">
                <div className="border-l-4 border-mauritania-green pl-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Antiquité
                  </h3>
                  <p className="text-gray-600">
                    Les premières civilisations et peuplements
                  </p>
                </div>
                <div className="border-l-4 border-blue-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Ère Islamique
                  </h3>
                  <p className="text-gray-600">
                    L'islamisation et les empires médiévaux
                  </p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Colonisation
                  </h3>
                  <p className="text-gray-600">
                    La période coloniale française
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Post-Indépendance
                  </h3>
                  <p className="text-gray-600">
                    La Mauritanie moderne depuis 1960
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Carte Interactive
              </h2>
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Carte interactive à venir</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
