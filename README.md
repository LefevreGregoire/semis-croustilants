# JS - Vite + React

Application web de commande de pizzas Kaamelott like construite avec React + Vite.

## Stack technique

- **React 18** - Bibliothèque UI
- **Vite** - Build tool et dev server avec HMR
- **CSS3** - Animations et design responsive
- **Web Audio API** - Effets sonores générés dynamiquement

## Installation

```bash
npm install
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## Fonctionnalités

### Gestion du panier
- Ajout/suppression d'articles avec quantités
- Calcul automatique du total
- Panier détaillé avec contrôles +/-
- Bouton reset pour vider le panier

### Système de jauge
- Barre de progression visuelle
- Incrémentation de 17% par article ajouté
- Maximum à 6 articles (100%)

### Système de succès (Achievements)
- 9 succès déblocables selon différentes conditions
- Stockage des succès débloqués en session
- Feedback visuel lors du déblocage

### Roue de la fortune
- Sélection aléatoire de produit
- Animation de rotation CSS
- Possibilité de relancer ou d'ajouter au panier

### Easter eggs
- Code Konami (↑↑↓↓←→←→BA)
- Compteur de clics sur le titre
- Messages spéciaux selon le total (42€, 100€, 666€)

### Audio
- Sons générés via Web Audio API (oscillateurs)
- Pas de fichiers audio externes
- Sons pour : ajout, suppression, reset, succès

### UI/UX
- Design responsive (mobile, tablet, desktop)
- Animations d'entrée (fadeIn, bounce)
- Thème sombre avec accents dorés
- Images via Unsplash

## Structure

```
src/
├── App.jsx      # Composant principal + logique
├── App.css      # Styles et animations
├── index.css    # Styles de base
└── main.jsx     # Point d'entrée React
```

## Scripts

- `npm run dev` - Serveur de développement
- `npm run build` - Build de production
- `npm run preview` - Preview du build
- `npm run lint` - Linter ESLint
