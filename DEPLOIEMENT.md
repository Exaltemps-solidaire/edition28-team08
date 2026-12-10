# Déploiement

Application pour l'association **Phénix** : aide sa trésorière à structurer la
prospection de mécènes et d'établissements, et à leur présenter un catalogue
d'actions à financer (wish list).

## Services

- `frontend/` — export statique Next.js, servi par nginx sur le port 80 du
  conteneur (8080 sur la VM). **Exposé au public.**
- `api/` — service Node sur le port `PORT` (8081 par défaut, 8081 sur la VM).
  Routes sous `/api/v1/...` (le préfixe `/api` n'est pas retiré par le proxy),
  `/health` et `/sante` à la racine.

## Services externes

Aucun pour l'instant : pas d'appel à un modèle d'IA, pas d'e-mail, pas de
paiement, pas de base de données à cette itération.

## Fragile / inachevé

- Le choix de persona (écran « Qui êtes-vous ? ») est stocké dans
  `localStorage` du navigateur, pas côté serveur : il ne survit pas à un
  changement d'appareil.
- Aucune donnée métier réelle encore : tableau de bord des contacts,
  catalogue des actions, fiche contact et composition de la proposition
  restent à construire (voir `ITERATIONS.md`).

## Contact

Équipe 08 (hackathon eXaltemps Solidaire) côté build ; la trésorière de
Phénix côté association.
