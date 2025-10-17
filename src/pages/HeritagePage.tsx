import React, { useState } from "react";
import {
  DocumentTextIcon,
  PhotoIcon,
  VideoCameraIcon,
  SpeakerWaveIcon,
  ArchiveBoxIcon,
  BookOpenIcon,
} from "@heroicons/react/24/outline";

const HeritagePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("documents");

  const tabs = [
    { id: "documents", name: "Documents", icon: DocumentTextIcon },
    { id: "photos", name: "Photographies", icon: PhotoIcon },
    { id: "videos", name: "Vidéos", icon: VideoCameraIcon },
    { id: "audio", name: "Audio", icon: SpeakerWaveIcon },
    { id: "archives", name: "Archives", icon: ArchiveBoxIcon },
    { id: "traditions", name: "Traditions", icon: BookOpenIcon },
  ];

  const sampleItems = [
    {
      title: "Manuscrit ancien",
      description: "Document historique datant du 18ème siècle",
      type: "document",
      date: "1750",
    },
    {
      title: "Photo de famille traditionnelle",
      description:
        "Photographie d'une famille mauritanienne dans les années 1950",
      type: "photo",
      date: "1950",
    },
    {
      title: "Cérémonie traditionnelle",
      description: "Vidéo d'une cérémonie de mariage traditionnel",
      type: "video",
      date: "2020",
    },
    {
      title: "Chant traditionnel",
      description: "Enregistrement audio d'un chant folklorique",
      type: "audio",
      date: "1985",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Patrimoine Culturel
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Documents rares, photographies historiques et archives
            audiovisuelles du patrimoine mauritanien
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-mauritania-green text-mauritania-green"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Filtres
              </h3>
              <div className="space-y-4">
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
                    Région
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Toutes les régions</option>
                    <option>Nouakchott</option>
                    <option>Trarza</option>
                    <option>Adrar</option>
                    <option>Hodh Ech Chargui</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Culture
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Toutes les cultures</option>
                    <option>Arabe</option>
                    <option>Berbère</option>
                    <option>Peul</option>
                    <option>Soninké</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Items Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sampleItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="h-48 bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl text-gray-500 mb-2">
                        {item.type === "document" && (
                          <DocumentTextIcon className="h-12 w-12 mx-auto" />
                        )}
                        {item.type === "photo" && (
                          <PhotoIcon className="h-12 w-12 mx-auto" />
                        )}
                        {item.type === "video" && (
                          <VideoCameraIcon className="h-12 w-12 mx-auto" />
                        )}
                        {item.type === "audio" && (
                          <SpeakerWaveIcon className="h-12 w-12 mx-auto" />
                        )}
                      </div>
                      <p className="text-gray-500 text-sm">{item.type}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">{item.date}</span>
                      <button className="bg-mauritania-green text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                        Voir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-8">
              <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors">
                Charger plus d'éléments
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeritagePage;
