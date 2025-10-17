# Tarikhna - Plateforme de Préservation du Patrimoine Mauritanien

## 🏛️ À Propos

Tarikhna (تاريخنا) est une plateforme dédiée à la préservation et à la valorisation du patrimoine mauritanien. Elle vise à documenter l'histoire, les cultures et les spécificités de la Mauritanie de manière précise et impartiale, tout en rendant ce savoir accessible à tous, particulièrement au peuple mauritanien pour mieux comprendre son pays.

## 🎯 Public Cible

- Étudiants et chercheurs
- Passionnés d'histoire
- Diaspora mauritanienne
- Grand public intéressé par la culture mauritanienne

## ✨ Fonctionnalités Principales

### 📚 Histoire de la Mauritanie

- **Périodes historiques** : Antiquité, ère islamique, colonisation, post-indépendance
- **Personnages historiques** et batailles importantes
- **Carte interactive** géolocalisant les événements par région
- **Chronologie interactive** pour explorer l'histoire par dates

### 🌍 Cultures Mauritaniennes

- **Exploration des cultures** : Arabe, Berbère, Peul, Soninké, Wolof, Hassaniya
- **Langues** : Histoire, origine et phrases courantes cliquables
- **Tribus et familles** : Présentation des différentes tribus par culture
- **Citations, proverbes et poèmes** propres à chaque culture
- **Jeux traditionnels** spécifiques à chaque communauté
- **Navigation contextuelle** : Le contenu s'adapte automatiquement à la culture sélectionnée

### 🗺️ Régions de Mauritanie

- **Description géographique, historique et culturelle** de chaque région
- **Spécificités locales** et patrimoine régional
- **Carte interactive** des régions

### 🏺 Patrimoine Culturel

- **Documents et photographies rares**
- **Archives audiovisuelles** : podcasts et courtes vidéos
- **Traditions et coutumes** mauritaniennes
- **Système de filtres avancés** par période, région, culture

### 🔍 Recherche Avancée

- **Recherche par mots-clés**, noms, dates ou sujets
- **Filtres multiples** : type de contenu, période, langue
- **Catégorisation intelligente** des résultats

### 🌐 Multilinguisme

- **Support Arabe et Français** (anglais prévu ultérieurement)
- **Interface adaptative** selon la langue sélectionnée

### 👥 Contributions Communautaires

- **Possibilité pour les visiteurs** de soumettre du contenu
- **Système de validation** pour maintenir la qualité
- **Enrichissement continu** de la base de données

## 🛠️ Technologies Utilisées

- **Frontend** : React 19 + TypeScript
- **Styling** : Tailwind CSS
- **Routing** : React Router DOM
- **Icons** : Heroicons
- **Animations** : Framer Motion
- **Build Tool** : Vite
- **Language Support** : Lucide React

## 🚀 Installation et Démarrage

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

### Installation

```bash
# Cloner le projet
git clone [url-du-repo]
cd Tarikhna

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

### Scripts Disponibles

```bash
npm run dev      # Démarrer le serveur de développement
npm run build    # Construire pour la production
npm run preview  # Prévisualiser la build de production
```

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Layout.tsx      # Layout principal
│   ├── Header.tsx      # En-tête avec navigation
│   ├── Footer.tsx      # Pied de page
│   └── LanguageSwitcher.tsx
├── pages/              # Pages de l'application
│   ├── HomePage.tsx    # Page d'accueil
│   ├── HistoryPage.tsx # Page Histoire
│   ├── CulturesPage.tsx # Page Cultures
│   ├── RegionsPage.tsx # Page Régions
│   ├── HeritagePage.tsx # Page Patrimoine
│   └── SearchPage.tsx # Page Recherche
├── data/               # Données et types
│   └── index.ts       # Types et données d'exemple
├── hooks/              # Hooks personnalisés
├── utils/              # Utilitaires
├── types/              # Types TypeScript
├── App.tsx            # Composant principal
├── main.tsx           # Point d'entrée
└── index.css          # Styles globaux
```

## 🎨 Design et UX

- **Interface intuitive** et navigation fluide
- **Design responsive** adapté à tous les écrans
- **Couleurs du drapeau mauritanien** intégrées dans le design
- **Animations subtiles** pour une expérience utilisateur agréable
- **Support RTL** pour le contenu arabe

## 🔮 Fonctionnalités Futures

- [ ] **Carte interactive** avec géolocalisation des événements
- [ ] **Chronologie interactive** avec filtres avancés
- [ ] **Système de contributions** avec validation
- [ ] **Base de données** complète avec API
- [ ] **Support audio** pour les phrases en langues locales
- [ ] **Mode hors-ligne** pour l'accès sans connexion
- [ ] **Application mobile** native
- [ ] **Support multilingue étendu** (anglais, wolof, etc.)

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence ISC. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact

- **Email** : contact@tarikhna.mr
- **Site Web** : [tarikhna.mr](https://tarikhna.mr)

---

**Fait avec ❤️ pour le patrimoine mauritanien**
