import React, { useState } from "react";
import {
  DocumentTextIcon,
  PhotoIcon,
  VideoCameraIcon,
  SpeakerWaveIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";

interface ContributionForm {
  type: "document" | "photo" | "video" | "audio" | "text";
  title: string;
  description: string;
  content: string;
  region: string;
  culture: string;
  period: string;
  contributorName: string;
  contributorEmail: string;
  source: string;
  tags: string;
}

const ContributionForm: React.FC = () => {
  const [formData, setFormData] = useState<ContributionForm>({
    type: "text",
    title: "",
    description: "",
    content: "",
    region: "",
    culture: "",
    period: "",
    contributorName: "",
    contributorEmail: "",
    source: "",
    tags: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
        <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Merci pour votre contribution !
        </h2>
        <p className="text-gray-600 mb-6">
          Votre contribution a été soumise avec succès. Elle sera examinée par
          notre équipe avant d'être publiée sur la plateforme.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="bg-mauritania-green text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
        >
          Soumettre une autre contribution
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Contribuer à Tarikhna
        </h1>
        <p className="text-lg text-gray-600">
          Partagez vos connaissances, documents ou témoignages pour enrichir
          notre patrimoine commun
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type de contribution */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Type de contribution
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { value: "document", label: "Document", icon: DocumentTextIcon },
              { value: "photo", label: "Photo", icon: PhotoIcon },
              { value: "video", label: "Vidéo", icon: VideoCameraIcon },
              { value: "audio", label: "Audio", icon: SpeakerWaveIcon },
              { value: "text", label: "Texte", icon: DocumentTextIcon },
            ].map(({ value, label, icon: Icon }) => (
              <label key={value} className="cursor-pointer">
                <input
                  type="radio"
                  name="type"
                  value={value}
                  checked={formData.type === value}
                  onChange={handleInputChange}
                  className="sr-only"
                />
                <div
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    formData.type === value
                      ? "border-mauritania-green bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Icon className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                  <div className="text-sm font-medium text-center">{label}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Informations de base */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Titre *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
              placeholder="Titre de votre contribution"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Source
            </label>
            <input
              type="text"
              name="source"
              value={formData.source}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
              placeholder="D'où provient cette information ?"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
            placeholder="Décrivez brièvement votre contribution"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contenu *
          </label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleInputChange}
            required
            rows={6}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
            placeholder="Le contenu de votre contribution (texte, description détaillée, etc.)"
          />
        </div>

        {/* Métadonnées */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Région
            </label>
            <select
              name="region"
              value={formData.region}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
            >
              <option value="">Sélectionner une région</option>
              <option value="nouakchott">Nouakchott</option>
              <option value="trarza">Trarza</option>
              <option value="adrar">Adrar</option>
              <option value="hodh-ech-chargui">Hodh Ech Chargui</option>
              <option value="hodh-el-gharbi">Hodh El Gharbi</option>
              <option value="assaba">Assaba</option>
              <option value="gorgol">Gorgol</option>
              <option value="guidimaka">Guidimaka</option>
              <option value="tiris-zemmour">Tiris Zemmour</option>
              <option value="inchiri">Inchiri</option>
              <option value="tagant">Tagant</option>
              <option value="dakhlet-nouadhibou">Dakhlet Nouadhibou</option>
              <option value="brakna">Brakna</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Culture
            </label>
            <select
              name="culture"
              value={formData.culture}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
            >
              <option value="">Sélectionner une culture</option>
              <option value="arabe">Arabe</option>
              <option value="berbere">Berbère</option>
              <option value="peul">Peul</option>
              <option value="soninke">Soninké</option>
              <option value="wolof">Wolof</option>
              <option value="hassaniya">Hassaniya</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Période
            </label>
            <select
              name="period"
              value={formData.period}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
            >
              <option value="">Sélectionner une période</option>
              <option value="antiquite">Antiquité</option>
              <option value="islamique">Ère Islamique</option>
              <option value="coloniale">Période Coloniale</option>
              <option value="post-independance">Post-Indépendance</option>
              <option value="contemporaine">Contemporaine</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tags (séparés par des virgules)
          </label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleInputChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
            placeholder="histoire, culture, tradition, etc."
          />
        </div>

        {/* Informations du contributeur */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Informations du contributeur
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom *
              </label>
              <input
                type="text"
                name="contributorName"
                value={formData.contributorName}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="contributorEmail"
                value={formData.contributorEmail}
                onChange={handleInputChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-mauritania-green focus:border-transparent"
                placeholder="votre@email.com"
              />
            </div>
          </div>
        </div>

        {/* Soumission */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3 bg-mauritania-green text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Envoi en cours..." : "Soumettre la contribution"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContributionForm;
