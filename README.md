#  Part 1




## 📚 Contenu

### 📂 Structure du projet

```
part1/
│
├── courseinfo/     (1.1 – 1.5)
├── unicafe/        (1.6 – 1.11)
└── anecdotes/      (1.12 – 1.14)
```

Chaque dossier contient une application React indépendante initialisée avec Vite.

---

## 🧩 Exercices réalisés

### 📌 1.1 – 1.5 : Courseinfo

Application affichant :

- Nom du cours
- Parties du cours
- Nombre d’exercices
- Total des exercices

**Concepts utilisés :**
- Composants React
- Props
- Refactorisation
- Décomposition en composants (`Header`, `Content`, `Part`, `Total`)

---

### ☕ 1.6 – 1.11 : Unicafe

Application de collecte de feedback client.

**Fonctionnalités :**
- Boutons : Good, Neutral, Bad
- Calcul automatique :
  - Total
  - Moyenne
  - Pourcentage positif
- Affichage conditionnel
- Tableau HTML pour les statistiques

**Concepts utilisés :**
- `useState`
- Gestion d’état
- Composants réutilisables (`Button`, `Statistics`, `StatisticLine`)
- Calculs dynamiques

---

### 🎭 1.12 – 1.14 : Anecdotes

Application affichant des anecdotes aléatoires sur le génie logiciel.

**Fonctionnalités :**
- Sélection aléatoire d’une anecdote
- Système de vote
- Stockage des votes dans un tableau
- Affichage de l’anecdote la plus votée

**Concepts utilisés :**
- `useState`
- Manipulation de tableaux
- Spread operator (`[...]`)
- `Math.random()`
- Recherche du maximum

---

## 🛠 Technologies utilisées

- React
- Vite
- JavaScript (ES6+)
- Node.js
- npm

---

## 💻 Installation et exécution

Entrer dans un dossier d'application :

```bash
cd courseinfo
npm install
npm run dev
```

Puis ouvrir :

```
http://localhost:5173
```

---

## 🧠 Bonnes pratiques appliquées

- Décomposition en petits composants  
- État centralisé dans `App`  
- Transmission des données via props  
- Refactorisation progressive  
- Aucun warning dans la console  

---

## 👩🏽‍💻 Auteur

**Iris Merveille Medon**  
Exercices réalisés dans le cadre du cours Full Stack Open.

---
