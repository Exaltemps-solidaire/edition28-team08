# Plan d'itérations — Phénix

**Source** : proposé par l'agent (aucun plan d'itérations de l'équipe trouvé dans `passation/cadrage/` ni dans `passation.json`).

**Temps restant annoncé** : 10 minutes (au moment de cette planification, 2026-12-10).
**Durée d'un tour de test de l'équipe** : 10 minutes.

**Plan validé le 2026-12-10** (temps confirmé à 10 minutes au début de `/iteration 1`, après une fausse alerte à 5 minutes corrigée par le développeur).

## ✂️ Arbitrage de capacité

Avec 10 minutes de temps restant total, le cycle normal d'une itération
(codage ≤ 10 min + publication ~5 min + tour de test 10 min) ne tient pas :
publication et tour de test seuls dépassent déjà le budget. Après
consultation du développeur, cette unique itération est donc une
**stabilisation**, sans tour de test de l'équipe :

- **Hors périmètre pour cette itération** : tout le reste du scénario
  (catalogue des actions, fiche contact, wish list, suivi de campagne) —
  reporté à une itération ultérieure, quand du temps sera de nouveau
  disponible.
- **Hors périmètre, ce que la séance a déjà écarté** : connexion/inscription,
  facturation et paiement en ligne, espace adhérent, planification des
  éducateurs, logistique des séjours, recensement automatique FINESS, envoi
  automatique de mails.
- **Pas de tour de test de l'équipe** cette fois : la version est signalée à
  PM Lab dès qu'elle est en ligne, sans attendre de retour, faute de budget.

## Itération 1 : le squelette est en ligne et montre l'écran « Qui êtes-vous ? »

- **Dans le périmètre** :
  - Vérifier/compléter le contrat de déployabilité du squelette existant
    (`api/`, `frontend/` déjà posés avec leurs `Dockerfile` et routes
    `/health` et `/sante`).
  - Ajouter `.env.example` et `DEPLOIEMENT.md` à la racine (exigés par la DoD
    de l'itération 1, absents actuellement).
  - Écran d'accueil « Qui êtes-vous ? » (sélection d'un persona parmi les
    rôles du scénario : trésorière, fondateur, mécène, établissement), avec
    données d'exemple fictives — pas de connexion.
  - Déployer selon `docs/guidelines-deploiement.md` (le `/CLAUDE.md` racine du
    serveur fait foi).
- **Hors périmètre** : tableau de bord des contacts, catalogue des actions,
  fiche contact, composition de la proposition — reportés.
- **Critères d'acceptation** :
  - Étant donné l'application déployée, quand on ouvre `/`, alors l'écran
    « Qui êtes-vous ? » s'affiche avec la liste des personas d'exemple.
  - Étant donné un persona choisi, quand on confirme, alors l'application
    retient ce choix (même en mémoire/local) pour la session.
  - Étant donné le déploiement, quand on appelle `/health` (front, 8080) et
    `/api/v1/health`-équivalent sur 8081, alors les deux répondent 200.
- **Hypothèse de l'équipe couverte** : aucune — cette itération pose le
  socle technique et l'entrée du scénario, pas encore la wish list mesurée.
- **Codage estimé** : au plus 10 minutes (probablement moins : le squelette
  existe déjà, il reste surtout l'écran et les deux fichiers de contrat).
- **Fichiers prévus** : `.env.example`, `DEPLOIEMENT.md`, un composant/écran
  « Qui êtes-vous ? » côté `frontend/src/`, éventuellement un point d'entrée
  de route associé. (~4 fichiers)
- **Tests unitaires prévus** : 1 à 2, sur la logique de sélection/persistance
  du persona (pas sur le balisage pur de l'écran).
- **Étapes ajoutées à la démo** (`e2e/demo.spec.ts`) : ouvrir l'application,
  choisir un persona (la trésorière), vérifier qu'il est retenu.
- **Bilan** : _à remplir en fin d'itération (durée de codage réelle,
  dépassement éventuel, fait, reporté, modifications fichier par fichier)._

## À venir (liste ordonnée, à détailler au fil de l'eau)

1. Le tableau de bord des contacts (mécènes/établissements, statut) avec
   données d'exemple.
2. Le catalogue des actions à financer (lecture seule, données d'exemple).
3. Le catalogue des actions devient réel et modifiable (ajout/retrait,
   coût, description) par la trésorière.
4. La fiche contact (coordonnées, historique, actions déjà financées).
5. La composition de la proposition : sélection d'actions du catalogue pour
   un contact, calcul du montant (la wish list).
6. L'enregistrement de la proposition et du prochain pas (relance, canal) —
   couvre l'hypothèse mesurée de l'équipe (≥1 action sélectionnée par un
   contact).
7. Le changement de statut du contact vers « partenaire » quand une action
   est choisie.
8. Habillage complet aux couleurs/charte de Phénix (`contexte/charte.md`,
   logo) si pas déjà fait en itération 1 par manque de temps.
