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
- **Bilan** :
  - Durée de codage réelle : 1 minute (budget 10 min respecté largement).
    Avant le codage, deux fausses alertes sur le temps restant (10 → 5 → 10
    minutes) ont été clarifiées avec le développeur.
  - Critères d'acceptation : les 2 premiers sont satisfaits (écran « Qui
    êtes-vous ? » affiché, persona retenu en session via localStorage) ;
    le 3ᵉ (`/health` et `/sante` sur les deux ports) est satisfait aussi,
    vérifié localement (`localhost:8080` et `:8081`) — `$URL_PUBLIQUE` reste
    à confirmer par le développeur dans son navigateur (hors harnais).
  - Reporté : rien de prévu n'a été coupé ; l'habillage charte Phénix reste
    dans « À venir » comme prévu dès la planification.
  - Blocages du harnais : aucun — `./scripts/verifier-deployabilite.sh`
    n'a signalé aucune borne ni alarme, `npm test` passe (2 tests api +
    3 tests frontend), `signaler-version.sh 1` a été accepté du premier coup.
  - Démo (`e2e/demo.spec.ts`, hors DoD) : étape de sélection de persona
    ajoutée, mais l'exécution locale échoue — Chromium headless ne trouve
    pas `libnspr4.so` sur cette machine (environnement, pas le code). Signalé
    sans bloquer la publication, déjà faite.
  - **Modifications** :
    - `frontend/src/personas.ts` (+ `.test.ts`) : liste des 4 personas du
      scénario et fonction de recherche — logique du critère 1 et 2.
    - `frontend/src/app/page.tsx` : écran « Qui êtes-vous ? » et écran
      « accueilli », persistance du choix en `localStorage` — critères 1 et 2.
    - `api/Dockerfile`, `frontend/Dockerfile` : images de base qualifiées en
      `docker.io/library/…` (consigne du `/CLAUDE.md` serveur) — critère 3.
    - `frontend/nginx.conf` : en-têtes de sécurité ajoutés, CSP adaptée
      (`connect-src 'self'` uniquement) — sécurité, pas un critère mais
      posture par défaut.
    - `.env.example`, `DEPLOIEMENT.md`, `podman-compose.yml` à la racine :
      contrat de déployabilité complété et déploiement effectif — critère 3.
    - `e2e/demo.spec.ts` : étape de sélection du persona ajoutée (hors DoD).

## Itération 2 : le tableau de bord des contacts, aux couleurs de Phénix

⚠️ Priorité ajustée par l'agent : la charte Phénix (couleurs, logo) remonte
en tête de l'« À venir » précédent, conformément à `PASSATION.md` qui
l'exige « dès la première livraison » — à valider par les cadreurs, qui
peuvent préférer garder l'ordre initial (données d'abord, style ensuite).

- **Dans le périmètre** : écran « Tableau de bord des contacts » listant des
  mécènes/établissements d'exemple fictifs avec leur statut (à contacter, en
  cours, partenaire) ; habillage aux couleurs/typographie de Phénix
  (`passation/contexte/charte.md`) et logo en en-tête, appliqués à
  l'ensemble de l'application (y compris l'écran « Qui êtes-vous ? »).
- **Hors périmètre** : actions sur un contact (fiche détaillée, proposition)
  — reportées à une itération suivante.
- **Critères d'acceptation** :
  - Étant donné un persona choisi, quand on arrive sur le tableau de bord,
    alors la liste des contacts d'exemple s'affiche avec leur statut.
  - Étant donné l'application, quand elle est affichée, alors elle utilise
    les couleurs et le logo de Phénix (plus de style par défaut).
- **Hypothèse de l'équipe couverte** : aucune — prépare l'écran qui mène à
  la wish list (itération ultérieure).
- **Codage estimé** : 8 à 10 minutes.
- **Fichiers prévus** : données d'exemple des contacts, composant tableau de
  bord, variables de thème/logo, mise à jour de `layout.tsx` et `page.tsx`.
  (~5 fichiers)
- **Tests unitaires prévus** : 1 à 2, sur le tri/filtrage des contacts par
  statut.
- **Étapes ajoutées à la démo** : après le choix du persona, vérifier que le
  tableau de bord des contacts s'affiche.
- **Bilan** :
  - Réalisée en deux temps : l'habillage Material UI/charte Phénix d'abord
    (demande explicite du développeur, hors commande `/iteration`, bilan
    dans `adr.md` du 2026-12-10), puis cette partie-ci — le tableau de bord
    des contacts proprement dit, sur demande directe du développeur
    (« tresorière ou président redirigés vers une liste de mécènes et
    d'établissements, un onglet chacun »), toujours sans repasser par la
    ceremonie de planification (temps jugé non bloquant par le développeur).
  - Critères d'acceptation : les deux sont satisfaits — après le choix d'un
    persona (trésorière ou fondateur), redirection vers `/contacts`, qui
    liste des contacts d'exemple avec leur statut (à contacter / en cours /
    partenaire), répartis en deux onglets Mécènes / Établissements.
  - Champs affichés par contact, choisis d'après le scénario de
    `PASSATION.md` (fiche contact : type, coordonnées, statut) et ses règles
    (coordonnées d'accueil de l'organisme seulement, marquées « à
    vérifier ») : nom, secteur (mécène) ou type de structure (établissement),
    ville, statut, coordonnées d'accueil. L'historique des échanges et les
    actions déjà financées restent dans la fiche contact détaillée (itération
    à venir), pas dans ce tableau de liste.
  - Données d'exemple fictives : mécènes répartis sur la France entière,
    établissements dans le Pays d'Aix (ESAT, FAM, foyer, GEM), conformément
    au scénario — aucune donnée réelle ni de santé.
  - Reporté : rien de prévu n'a été coupé.
  - Blocages du harnais : aucun — `verifier-deployabilite.sh` ne signale
    aucune borne, `npm test` passe (2 tests api + 6 tests frontend, dont 3
    nouveaux sur `contactsParType`).
  - **Modifications** :
    - `frontend/src/contacts.ts` (+ `.test.ts`) : modèle et données
      d'exemple des contacts, fonction `contactsParType` — logique du
      critère 1.
    - `frontend/src/app/page.tsx` : le choix d'un persona redirige vers
      `/contacts` au lieu d'afficher un écran « accueilli » statique —
      critère 1.
    - `frontend/src/app/contacts/page.tsx` : nouvel écran, deux onglets MUI
      (Mécènes / Établissements), carte par contact (nom, secteur/type,
      ville, statut, coordonnées « à vérifier »), bouton « Changer de rôle »
      — critères 1 et 2.
    - `frontend/nginx.conf` : CSP corrigée (`style-src 'self'
      'unsafe-inline'`) pour les styles injectés par Emotion/MUI — correctif
      signalé par le développeur après la première livraison du thème.
    - `e2e/demo.spec.ts` : étapes ajoutées (tableau de bord visible, onglet
      Établissements, contact d'exemple visible) — hors DoD.

## Itération 3 : profil dans la navbar et fiche contact

- **Dans le périmètre** (demande directe du développeur, hors cérémonie
  `/iteration`) : le profil choisi (persona) s'affiche en permanence dans la
  barre de navigation, modifiable à tout moment via une combo box ; cliquer
  sur un contact du tableau de bord ouvre sa fiche détaillée (coordonnées,
  historique des échanges, actions déjà financées) ; la fiche contact permet
  d'ajouter une nouvelle action financée.
- **Hors périmètre** : composition de la proposition (sélection d'actions du
  catalogue), changement de statut automatique — reportés.
- **Critères d'acceptation** :
  - Étant donné un persona choisi, quand on est sur n'importe quel écran,
    alors son nom et son rôle sont visibles dans la navbar, modifiables via
    une liste déroulante.
  - Étant donné le tableau de bord, quand on clique sur un contact, alors sa
    fiche s'ouvre avec coordonnées, historique et actions déjà financées.
  - Étant donné une fiche contact, quand on saisit un libellé et un montant
    valides et qu'on enregistre, alors l'action apparaît dans l'historique
    financé et le total est recalculé.
- **Codage estimé** : au-delà d'une itération de 10 minutes au strict
  (3 écrans impactés + logique métier + tests), fait en une passe continue à
  la demande du développeur, sans repasser par la planification formelle.
- **Bilan** :
  - Critères d'acceptation : les 3 sont satisfaits, vérifiés par un test
    Playwright ad hoc contre le conteneur déployé (navbar, clic contact,
    ajout d'action, changement de persona).
  - Tests unitaires : `contacts.test.ts` (+`trouverContact`, 2 tests) et
    nouveau `actionsFinancees.test.ts` (5 tests : validation, total) —
    `npm test` passe (15 tests frontend + 2 api).
  - Blocages du harnais : aucun — `verifier-deployabilite.sh` ne signale
    aucune borne, `eslint --max-warnings=0` propre après correction d'un
    `eslint-disable` devenu inutile dans `PersonaContext.tsx`.
  - Reporté : rien de prévu n'a été coupé.
  - **Modifications** :
    - `frontend/src/PersonaContext.tsx` (nouveau) : contexte React centralisant
      la lecture/écriture du persona en `localStorage`, remplace la logique
      dupliquée dans chaque page — sert les 3 critères.
    - `frontend/src/app/ThemeRegistry.tsx` : navbar avec combo box MUI
      (`Select`) affichant et modifiant le persona courant — critère 1.
    - `frontend/src/app/page.tsx`, `frontend/src/app/contacts/page.tsx` :
      migrés vers `usePersona()` ; le tableau de bord rend chaque carte
      cliquable (`CardActionArea`) vers `/contacts/[id]` — critère 2.
    - `frontend/src/contacts.ts` (+ `.test.ts`) : ajout de `historique`,
      `actionsFinancees` par contact et de `trouverContact(id)` — critère 2.
    - `frontend/src/actionsFinancees.ts` (+ `.test.ts`, nouveau) : logique
      métier de validation et de total des actions financées — critère 3.
    - `frontend/src/app/contacts/[id]/page.tsx` (Server Component,
      `generateStaticParams`) et `FicheContact.tsx` (Client Component) :
      nouvelle route dynamique compatible export statique, affichage et
      ajout d'actions financées persistées en `localStorage` par contact —
      critères 2 et 3.
    - `e2e/demo.spec.ts` : étapes ajoutées (navbar, ouverture de fiche,
      ajout d'une action) — hors DoD.

## Itération 4 : préparer l'envoi d'un mail depuis la fiche contact

❗️ **La passation exclut explicitement cette fonctionnalité du périmètre** :
`passation/cadrage/7-prd.md` liste « Envoi automatique de mails ou de
courriers » dans les points hors périmètre pour cette version. L'agent n'a
donc pas construit d'envoi automatique depuis un serveur : la fiche contact
compose le sujet et le corps du mail et ouvre la messagerie du bénévole
(lien `mailto:`), qui l'envoie lui-même — c'est le bénévole qui envoie, pas
l'outil. À confirmer auprès des cadreurs que cette lecture convient.

- **Dans le périmètre** (demande directe du développeur) : depuis la fiche
  contact, choisir un modèle de mail parmi trois (sensibilisation pour
  trouver de nouveaux mécènes, relance d'un partenaire déjà financeur en
  rappelant ses actions déjà financées, remerciement avec remplissage
  dynamique de l'action et du montant), prévisualiser le sujet et le corps,
  et ouvrir sa messagerie pré-remplie (`mailto:`).
- **Hors périmètre** : envoi automatique depuis l'application (exclu par la
  passation), historisation de l'envoi dans le suivi de campagne — reportés.
- **Critères d'acceptation** :
  - Étant donné une fiche contact, quand on choisit un modèle, alors le
    sujet et le corps prévisualisés correspondent au modèle (sensibilisation
    générique, relance citant les actions déjà financées du contact,
    remerciement citant une action et son montant choisis).
  - Étant donné le modèle de remerciement, quand on choisit une action déjà
    financée, alors son libellé et son montant apparaissent dans le mail.
  - Étant donné une adresse de destinataire saisie, quand on clique sur
    « Ouvrir dans ma messagerie », alors un lien `mailto:` pré-rempli
    (sujet + corps) est généré.
- **Bilan** :
  - Critères d'acceptation : les 3 sont satisfaits, vérifiés par un test
    Playwright ad hoc (changement de modèle, choix d'une action, lien
    `mailto:` généré) et par la démo mise à jour.
  - Tests unitaires : nouveau `emailTemplates.test.ts` (4 tests : contenu
    des 3 modèles, encodage du lien `mailto:`) — `npm test` passe (19 tests
    frontend + 2 api).
  - Blocages du harnais : aucun — `verifier-deployabilite.sh` ne signale
    aucune borne, `eslint --max-warnings=0` propre.
  - Reporté : rien de prévu n'a été coupé ; l'envoi automatique reste hors
    périmètre par décision de la passation, pas par manque de temps.
  - **Modifications** :
    - `frontend/src/emailTemplates.ts` (+ `.test.ts`, nouveau) : les 3
      modèles de mail et la génération du lien `mailto:` — logique des
      3 critères.
    - `frontend/src/app/contacts/[id]/FicheContact.tsx` : section « Envoyer
      un mail » (choix du modèle, choix de l'action pour le remerciement,
      adresse du destinataire, prévisualisation, bouton d'ouverture de la
      messagerie) — critères 1, 2 et 3.
    - `e2e/demo.spec.ts` : étapes ajoutées (choix du modèle de remerciement,
      préparation de l'envoi) — hors DoD.

## Itération 5 : URL du site et signature dans les mails

❗️ Demande du développeur : « une signature du Président de l'association » —
aucun rôle « président » n'existe dans la passation (`personas.ts` ne connaît
que « fondateur » et « trésorière »). Substitué par le fondateur, seul rôle de
direction trouvé, en le signalant explicitement. URL retenue :
`www.assophenix.fr`, seule adresse de site trouvée dans la passation
(`passation/documents-association/plaquette-offre.md`).

- **Dans le périmètre** : chaque modèle de mail se termine par la signature
  du fondateur et l'URL du site de l'association.
- **Critères d'acceptation** :
  - Étant donné n'importe quel modèle de mail généré, alors son corps
    contient l'URL du site et la signature du fondateur.
- **Bilan** :
  - Critère satisfait pour les 3 modèles, vérifié par un test ajouté à
    `emailTemplates.test.ts` (parcourt les 3 modèles).
  - Tests unitaires : `npm test` passe (19 tests frontend dont le nouveau +
    2 api).
  - Blocages du harnais : aucun.
  - **Modifications** :
    - `frontend/src/emailTemplates.ts` : constante `URL_SITE`, fonction
      `genererSignature()` utilisée dans les 3 modèles — critère unique.

## Itération 6 : ajout de mécène/établissement et promotion automatique au statut Partenaire

- **Dans le périmètre** : depuis le tableau de bord, un bouton permet
  d'ajouter un mécène ou un établissement (nom, ville, secteur/type,
  coordonnées), créé avec le statut « à contacter » ; dès qu'une action
  financée est enregistrée pour un contact (mécène ou établissement), son
  statut passe automatiquement à « Partenaire ».
- **Hors périmètre** : suppression/édition d'un contact existant, retour
  arrière du statut « Partenaire » — non demandés.
- **Critères d'acceptation** :
  - Étant donné le tableau de bord, quand on ajoute un mécène ou un
    établissement avec tous les champs renseignés, alors il apparaît dans
    l'onglet correspondant avec le statut « À contacter ».
  - Étant donné un contact à contacter ou en cours, quand on enregistre une
    action financée depuis sa fiche, alors son statut devient « Partenaire ».
- **Obstacle technique rencontré et résolu** : la fiche contact utilisait une
  route dynamique d'export statique (`/contacts/[id]`, `generateStaticParams`
  figé au build) — incompatible avec des contacts créés à l'exécution,
  absents du build. Migrée vers une route à paramètre de requête
  (`/contacts/fiche?id=...`), entièrement cliente, sans pré-génération.
- **Bilan** :
  - Les 2 critères sont satisfaits, vérifiés par un test Playwright ad hoc
    contre le conteneur déployé (ajout d'un mécène, ouverture de sa fiche,
    ajout d'une action, statut Partenaire affiché, contact toujours visible
    dans le tableau de bord après retour).
  - Tests unitaires : `contacts.test.ts` étendu (`estContactValide`,
    `creerContact`, 3 tests) — `npm test` passe (21 tests frontend + 2 api).
  - Blocages du harnais : aucun — `verifier-deployabilite.sh` ne signale
    aucune borne, `eslint --max-warnings=0` propre, build statique réussi.
  - Reporté : rien de prévu n'a été coupé.
  - **Modifications** :
    - `frontend/src/contacts.ts` (+ `.test.ts`) : type `NouveauContact`,
      `estContactValide`, `creerContact` — logique du critère 1.
    - `frontend/src/ContactsContext.tsx` (nouveau) : contexte React
      centralisant contacts ajoutés, actions financées supplémentaires et
      surcharges de statut dans une seule clé `localStorage`
      (`phenix-contacts-etat`) ; `ajouterContact()` et
      `ajouterActionFinancee()` (qui force le statut à `partenaire`) —
      logique des 2 critères.
    - `frontend/src/app/ThemeRegistry.tsx` : ajout de `ContactsProvider`
      autour de l'application.
    - `frontend/src/app/contacts/page.tsx` : consomme `useContacts()` au lieu
      des données statiques, bouton + boîte de dialogue « Ajouter un
      mécène/établissement », liens vers `/contacts/fiche?id=...` —
      critère 1.
    - `frontend/src/app/contacts/fiche/page.tsx` (remplace
      `contacts/[id]/page.tsx`) : route cliente sans
      `generateStaticParams`, lit `id` dans l'URL après montage, cherche le
      contact dans `useContacts()` — résout l'obstacle technique.
    - `frontend/src/app/contacts/fiche/FicheContact.tsx` (déplacé depuis
      `contacts/[id]/`) : n'a plus sa propre persistance `localStorage`,
      délègue à `ajouterActionFinancee()` du contexte — critère 2.
    - `e2e/demo.spec.ts` : inchangé cette fois (la démo reste sur le
      scénario ESAT les Oliviers existant), à compléter si le temps le
      permet.

## Itération 7 : tableau de bord regroupé par Prospect / Partenaire, puis par type

⚠️ Choix d'interprétation : les statuts existants sont à_contacter / en_cours /
partenaire. L'onglet principal « Prospects » regroupe à_contacter et en_cours
(deux étapes d'un même prospect tant qu'il n'a rien financé) ; le badge de
statut précis (À contacter / En cours) reste affiché sur chaque carte pour ne
pas perdre cette granularité.

- **Dans le périmètre** (demande directe du développeur) : le tableau de bord
  s'organise d'abord en deux onglets, Prospects et Partenaires, puis au sein
  de chaque onglet, deux sections distinctes Mécènes / Établissements.
- **Hors périmètre** : suppression de l'ancien filtre par type en onglet
  principal (remplacé, pas cumulé) — pas de demande de garder les deux modes.
- **Critères d'acceptation** :
  - Étant donné le tableau de bord, quand on l'ouvre, alors deux onglets
    Prospects / Partenaires sont visibles, chacun avec son compte.
  - Étant donné un onglet choisi, alors les contacts y sont présentés en deux
    sections Mécènes / Établissements.
  - Étant donné un contact qui devient partenaire (action financée), alors il
    bascule de l'onglet Prospects vers Partenaires.
- **Bilan** :
  - Les 3 critères sont satisfaits, vérifiés par un test Playwright ad hoc
    (onglets visibles, sections Mécènes/Établissements, Fondation Lumis
    visible seulement sous Partenaires) et par `e2e/demo.spec.ts` mis à jour.
  - Tests unitaires : `contacts.test.ts` étendu (`groupeStatut`, 2 tests) —
    `npm test` passe (23 tests frontend + 2 api).
  - Blocages du harnais : aucun — `verifier-deployabilite.sh` ne signale
    aucune borne, `eslint --max-warnings=0` propre, build statique réussi.
  - Reporté : rien de prévu n'a été coupé.
  - **Modifications** :
    - `frontend/src/contacts.ts` (+ `.test.ts`) : `groupeStatut(statut)` —
      logique du critère 3.
    - `frontend/src/app/contacts/page.tsx` : onglets principaux
      Prospects/Partenaires, sections Mécènes/Établissements, les deux
      boutons d'ajout ne dépendent plus d'un onglet par type — critères 1
      et 2.
    - `e2e/demo.spec.ts` : étape du tableau de bord mise à jour (nouveaux
      onglets, nouvelles sections) — hors DoD.

## Itération 8 : campagnes de mail avec modèles éditables et créables

- **Dans le périmètre** : les 3 modèles de mail (sensibilisation, relance,
  remerciement) deviennent des textes avec variables `{{...}}`, éditables
  dans un menu d'administration (`/admin/templates`) qui liste tous les
  modèles et affiche le détail du modèle sélectionné ; possibilité d'y créer
  un modèle de zéro (libellé, sujet, corps vides au départ) ; le mail
  généré pour un contact (fiche contact) reste modifiable juste pour cet
  envoi, sans toucher au modèle ; un bouton « Créer une campagne » sur le
  tableau de bord ouvre un choix libre d'un modèle + d'une liste de contacts
  (cases à cocher, tous statuts), puis affiche un lien `mailto:` par contact
  choisi.
- **Hors périmètre** : aucun envoi automatique ou groupé réel (la passation
  exclut l'envoi automatique de mails) — chaque mail s'ouvre un par un dans
  la messagerie du poste ; pas de suppression des modèles créés ; les
  variables `{{action}}`/`{{montant}}` ne se substituent que pour le modèle
  historique « remerciement » (lié à une action financée), un modèle créé de
  zéro n'a pas cette liaison automatique — ⚠️ à confirmer si une autre
  association variable↔action est attendue.
- **Critères d'acceptation** :
  - Étant donné le menu d'administration, quand on modifie un modèle ou
    qu'on en crée un nouveau, alors il apparaît dans la liste et son contenu
    est repris lors d'une campagne ou d'un envoi individuel.
  - Étant donné une fiche contact avec un modèle choisi, quand on modifie le
    sujet ou le corps, alors seul ce mail change (le modèle reste intact).
  - Étant donné le tableau de bord, quand on clique « Créer une campagne »,
    alors on choisit un modèle et une liste libre de contacts, et chacun
    obtient un lien mailto pré-rempli.
- **Hypothèse de l'équipe couverte** : aucune nouvelle (prolonge l'outillage
  de contact déjà posé en itération 6-7).
- **Bilan** :
  - Les 3 critères sont satisfaits, vérifiés par un test Playwright ad hoc
    (création de modèle, liste→détail dans l'admin, campagne avec modèle et
    contact choisis, lien mailto correctement encodé), supprimé après usage.
  - Tests unitaires : `emailTemplates.test.ts` étendu (modèle personnalisé
    fourni en paramètre) — `npm test` passe (26 tests frontend + 2 api).
  - Blocages du harnais : aucun — `verifier-deployabilite.sh` ne signale
    aucune borne, `eslint --max-warnings=0` propre, build statique réussi.
  - Reporté : rien de prévu n'a été coupé ; `e2e/demo.spec.ts` n'a pas été
    mis à jour avec ces étapes (hors DoD, à faire si le temps le permet).
  - **Modifications** :
    - `frontend/src/emailTemplates.ts` : `IdTemplate` devient une chaîne
      libre, `ModeleMail` reste `{id, libelle, sujet, corps}`,
      `creerIdTemplate()` pour les modèles créés de zéro, `genererEmail`
      simplifié (plus de repli implicite sur les modèles par défaut).
    - `frontend/src/TemplatesContext.tsx` : sépare les surcharges des 3
      modèles par défaut (`phenix-templates`) des modèles créés de zéro
      (`phenix-templates-personnalises`), nouvelle action `ajouterTemplate`.
    - `frontend/src/app/admin/templates/page.tsx` : réécrit en liste de
      modèles (colonne de gauche) + éditeur du modèle sélectionné (libellé,
      sujet, corps), bouton « + Nouveau modèle ».
    - `frontend/src/app/contacts/page.tsx` : retire le bouton « Contacter
      les « À contacter » », ajoute « Créer une campagne » avec sélection
      d'un modèle (menu déroulant) et de contacts (cases à cocher parmi
      tous les contacts), génération d'un lien mailto par contact choisi.
    - `frontend/src/emailTemplates.test.ts` : nouveau test sur un modèle
      personnalisé fourni en paramètre de `genererEmail`.

## Itération 9 : suppression de modèles/contacts, filtres et sélection groupée dans la campagne

- **Dans le périmètre** : suppression possible d'un modèle de mail créé de
  zéro (pas des 3 modèles par défaut, qui se réinitialisent mais ne
  disparaissent jamais) ; suppression d'un contact depuis le tableau de bord
  (bouton par carte) ; dans « Créer une campagne », deux filtres (Statut,
  Type) réduisent la liste de contacts proposée, le type du contact apparaît
  en libellé dans chaque ligne, et une case « Tout sélectionner » coche/
  décoche tous les contacts actuellement filtrés.
- **Hors périmètre** : pas de confirmation avant suppression (ni modèle, ni
  contact) — ⚠️ à valider avec vous si une confirmation est attendue avant
  mise en prod, vu que la suppression est irréversible (localStorage) ; pas
  de suppression groupée de contacts.
- **Critères d'acceptation** :
  - Étant donné un modèle créé de zéro, quand on clique « Supprimer », alors
    il disparaît de la liste des modèles (les 3 modèles par défaut n'ont pas
    ce bouton).
  - Étant donné une carte contact du tableau de bord, quand on clique
    « Supprimer », alors le contact disparaît du tableau de bord.
  - Étant donné la campagne, quand on choisit un statut et/ou un type,
    alors seuls les contacts correspondants sont listés (avec leur type en
    libellé) et « Tout sélectionner » ne coche que ceux-là.
- **Hypothèse de l'équipe couverte** : aucune nouvelle (prolonge l'itération 8).
- **Bilan** :
  - Les 3 critères sont satisfaits, vérifiés par un test Playwright ad hoc
    (suppression de modèle personnalisé, filtre Type + tout sélectionner,
    suppression de contact), supprimé après usage.
  - Tests unitaires : inchangés, aucune nouvelle logique métier isolable
    au-delà de ce que `emailTemplates.test.ts`/`contacts.test.ts` couvrent
    déjà — `npm test` passe (26 tests frontend + 2 api).
  - Blocages du harnais : aucun — `verifier-deployabilite.sh` ne signale
    aucune borne, `eslint --max-warnings=0` propre, build statique réussi.
  - Reporté : confirmation avant suppression (⚠️ ci-dessus).
  - **Modifications** :
    - `frontend/src/ContactsContext.tsx` : `contactsSupprimes: string[]`
      dans l'état persisté, `supprimerContact(id)` — critère 2.
    - `frontend/src/TemplatesContext.tsx` : `supprimerTemplate(id)`, limité
      aux modèles personnalisés — critère 1.
    - `frontend/src/app/admin/templates/page.tsx` : bouton « Supprimer »
      dans l'éditeur (visible seulement hors des 3 modèles par défaut).
    - `frontend/src/app/contacts/page.tsx` : bouton « Supprimer » par carte
      contact ; `DialogueCampagne` enrichi de filtres Statut/Type, libellé
      de type par contact, case « Tout sélectionner ».

## À venir (liste ordonnée, à détailler au fil de l'eau)

1. Le catalogue des actions à financer (lecture seule, données d'exemple).
2. Le catalogue des actions devient réel et modifiable (ajout/retrait,
   coût, description) par la trésorière.
3. La composition de la proposition : sélection d'actions du catalogue pour
   un contact, calcul du montant (la wish list).
4. L'enregistrement de la proposition et du prochain pas (relance, canal) —
   couvre l'hypothèse mesurée de l'équipe (≥1 action sélectionnée par un
   contact).
