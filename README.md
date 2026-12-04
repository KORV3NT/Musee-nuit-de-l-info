# Musée des réussites de l'Humanité 2006–2046

Site de la Nuit de l'Info 2026 (sujet 1), réécrit en **React + TypeScript** avec **Vite** et **MUI**.
Il comprend l'attraction **Le Dédale des souvenirs**, qui répond au défi Laser Game Evolution.

## Lancer le site

Il faut Node 18 ou plus récent.

```bash
npm install
npm run dev        # développement : http://localhost:5173
```

Pour le jour J (site construit + classement partagé entre tous les joueurs) :

```bash
npm start          # construit le site puis lance le serveur : http://localhost:8046
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement Vite, rechargement à chaud |
| `npm run build` | Vérification TypeScript puis construction dans `dist/` |
| `npm run serveur` | Sert `dist/` et le classement sur le port 8046 (sans reconstruire) |
| `npm start` | `build` puis `serveur` |
| `npm run lint` | Analyse du code (oxlint) |

En développement, Vite relaie `/api` vers le port 8046 : lancez `npm run serveur` dans un second terminal pour tester le classement partagé. Sans serveur, le classement reste dans le navigateur et la page l'indique.

## Pages

| Adresse | Rôle |
|---|---|
| `/` | Accueil : salles, attraction, exposition éphémère, frise 2006–2046 |
| `/salles` | Plan du musée |
| `/salles/cosmos` | Une salle, avec filtres Faits réels / Souvenirs du futur |
| `/pieces/crispr` | Fiche (cartel) d'une pièce, avec pièces précédente et suivante |
| `/collection` | Toute la collection : recherche et filtres, gardés dans l'adresse (`?q=lune&statut=imagine`) |
| `/dedale` | Le Dédale des souvenirs |

## Enrichir le musée

Tout le contenu est dans **`src/donnees/musee.ts`** : ajouter un objet dans `oeuvres` ou `salles` suffit, les pages se mettent à jour seules. Les types (`src/donnees/types.ts`) signalent les fautes de saisie dès la compilation.
Pour une image, déposez-la dans `public/img/` puis ajoutez `image: { src: '/img/mon-image.jpg', alt: "Description de l'image" }`.

La collection compte 22 pièces. Celles de 2006 à 2022 sont des faits réels (`statut: 'reel'`) ; celles de 2029 à 2046 sont des souvenirs du futur (`statut: 'imagine'`), signalés par un badge texte et un cadre en pointillés, jamais par la couleur seule. Quatre souvenirs du futur font référence à Epitech : la Piscine ouverte à tous (2029), le campus lunaire (2037), l'EIP de l'eau potable (2038) et la Moulinette devenue bien commun (2042).

## Organisation du code

```
src/
  donnees/      contenu (musee.ts), types et fonctions utilitaires
  theme/        thème MUI : couleurs sombre et clair, polices
  preferences/  choix du thème selon l'appareil
  composants/   gabarit (en-tête, pied de page), cartes, fil d'Ariane…
  pages/        une page par route
  dedale/       le jeu, indépendant de React : règles, génération, moteur, dessin, sons, classement
serveur.js      serveur Node sans dépendance : dist/ + API du classement
```

## Thème

Sombre par défaut (musée de nuit), clair si l'appareil le demande. Polices servies par le site (aucun appel à Google Fonts).

## Le Dédale des souvenirs (défi Laser Game Evolution)

Labyrinthe 2D généré : chaque porte est une pièce du musée et cache l'un des **11 effets** (souvenir retrouvé, souvenir effacé, commandes inversées, téléportation, recharge laser, sablier, faille temporelle, brouillard, points doublés, points inversés, plan du musée). L'effet d'une porte change avec le temps et à chaque passage.

- **Séquences secrètes** : 3 portes dans l'ordre chronologique (Saut temporel : +150 points et +10 s) ou 3 souvenirs du futur d'affilée (Vision du futur : plan affiché 6 s).
- **Laser** : les murs fissurés se détruisent et ouvrent des raccourcis ; sur un mur solide, le tir est perdu.
- **Chrono** de 2 min 30, pseudo, **2 modes** : Défi du jour (graine commune, même dédale pour tout le monde) et Exploration (nouveau dédale à chaque partie).
- **Accessible** : jouable au clavier ou aux boutons, touche <kbd>E</kbd> pour décrire les alentours aux lecteurs d'écran, pause, journal annoncé.
- Sons et musique générés par la Web Audio API, donc libres de droits.

Réglages dans `src/dedale/regles.ts` (objets `REGLES` et `EFFETS`). Dans la console du navigateur, `DEDALE.partie()` donne accès à la partie en cours pour les tests.

### Classement partagé

`npm start` (ou `npm run serveur` après un build) partage le classement dans `scores.json`. Le serveur vérifie la forme des scores mais pas leur vraisemblance : il fait confiance au navigateur.
