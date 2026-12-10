# Architecture Decision Record (ADR)

Journal des décisions d'architecture prises pendant le hackathon (dépendance nouvelle, stockage, pattern structurant).

Une entrée par décision, ajoutée à la fin, au format :

```
### AAAA-MM-JJ — <titre court>

- **Décision** : ce qui a été choisi
- **Contexte** : le problème à résoudre
- **Alternatives envisagées** : les autres options, et pourquoi elles sont écartées
- **Conséquences** : les compromis acceptés
```

Le fichier est un journal : on ajoute, on ne réécrit pas. Pour revenir sur une décision, une nouvelle entrée le dit explicitement.

---

## Décisions

### 2026-12-10 — Material UI pour le style du front

- **Décision** : adoption de Material UI (`@mui/material`, `@emotion/react`,
  `@emotion/styled`, `@mui/material-nextjs`) comme bibliothèque de
  composants et de thème, demandée par le développeur. Le thème reprend la
  palette de `passation/contexte/charte.md` : encre (#2B211C) en couleur
  principale pour les boutons (contraste suffisant), rouge-orangé (#E2652A)
  pour les grands titres, jaune/orange réservés au décor (contraste
  insuffisant en texte sur blanc, non utilisés comme couleur d'action). Le
  logo de l'association est posé dans l'en-tête (`frontend/public/logo.png`,
  copié depuis `passation/contexte/logo.png`, conformément à `PASSATION.md`).
- **Contexte** : demande explicite de styliser le site avec Material UI ;
  coïncide avec l'exigence de la passation d'habiller l'application aux
  couleurs de Phénix dès la première livraison.
- **Alternatives envisagées** : CSS pur / CSS modules (déjà en place, écarté
  car la demande porte spécifiquement sur Material UI) ; Tailwind (non
  demandé, écarté pour ne pas ajouter une deuxième dépendance de style).
- **Conséquences** : nouvelle dépendance de poids notable côté bundle front
  (acceptable pour un export statique) ; nécessite un composant client
  dédié (`ThemeRegistry.tsx`) car un thème MUI contient des fonctions qui ne
  peuvent pas traverser la frontière serveur/client d'un layout resté
  composant serveur. `npm audit fix` a été appliqué (sans `--force`) pour
  corriger deux vulnérabilités introduites transitivement (sharp,
  source-map-js) ; une vulnérabilité critique pré-existante sur Next.js
  16.3.5 reste non corrigée (upgrade majeur hors périmètre de cette
  décision, signalé séparément au développeur).
