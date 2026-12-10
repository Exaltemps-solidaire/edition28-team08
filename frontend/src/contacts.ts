// Données d'exemple fictives (PASSATION.md : aucune donnée réelle, coordonnées d'accueil
// des organismes uniquement, jamais une coordonnée personnelle d'un financeur).

import type { ActionFinancee } from "./actionsFinancees";

export type TypeContact = "mecene" | "etablissement";

export type StatutContact = "a_contacter" | "en_cours" | "partenaire";

export type EchangeHistorique = {
  id: string;
  date: string;
  canal: "mail" | "telephone" | "visite";
  resume: string;
};

export type Contact = {
  id: string;
  type: TypeContact;
  nom: string;
  ville: string;
  // Secteur d'activité pour un mécène, type de structure médico-sociale pour un établissement.
  secteurOuType: string;
  statut: StatutContact;
  coordonnees: string;
  historique: EchangeHistorique[];
  actionsFinancees: ActionFinancee[];
};

export const LIBELLES_STATUT: Record<StatutContact, string> = {
  a_contacter: "À contacter",
  en_cours: "En cours",
  partenaire: "Partenaire",
};

export type GroupeStatut = "prospect" | "partenaire";

// Regroupement d'affichage du tableau de bord : "à contacter" et "en cours" sont deux
// étapes d'un même prospect tant qu'il n'a rien financé ; le badge de statut précis
// (À contacter / En cours) reste affiché sur chaque carte.
export function groupeStatut(statut: StatutContact): GroupeStatut {
  return statut === "partenaire" ? "partenaire" : "prospect";
}

export const CONTACTS: Contact[] = [
  // Mécènes : recensés sur la France entière (PASSATION.md).
  {
    id: "mecene-1",
    type: "mecene",
    nom: "Fondation Lumis",
    ville: "Lyon",
    secteurOuType: "Fondation d'entreprise",
    statut: "partenaire",
    coordonnees: "01 23 45 67 89",
    historique: [
      { id: "h1", date: "2025-09-12", canal: "mail", resume: "Premier contact, envoi de la plaquette Phénix." },
      { id: "h2", date: "2025-10-03", canal: "visite", resume: "Visite de l'ESAT les Oliviers avec le fondateur." },
    ],
    actionsFinancees: [
      { id: "a1", libelle: "Matériel sportif adapté", montant: 2500, date: "2025-11-05" },
    ],
  },
  {
    id: "mecene-2",
    type: "mecene",
    nom: "Banque Régionale du Sud",
    ville: "Marseille",
    secteurOuType: "Banque",
    statut: "en_cours",
    coordonnees: "contact@banque-sud.example",
    historique: [
      { id: "h3", date: "2025-11-20", canal: "telephone", resume: "Échange sur le budget mécénat 2026." },
    ],
    actionsFinancees: [],
  },
  {
    id: "mecene-3",
    type: "mecene",
    nom: "Atelier Dorval",
    ville: "Nantes",
    secteurOuType: "Artisanat",
    statut: "a_contacter",
    coordonnees: "02 34 56 78 90",
    historique: [],
    actionsFinancees: [],
  },
  {
    id: "mecene-4",
    type: "mecene",
    nom: "Groupe Ferréol",
    ville: "Lille",
    secteurOuType: "Industrie",
    statut: "a_contacter",
    coordonnees: "accueil@groupe-ferreol.example",
    historique: [],
    actionsFinancees: [],
  },
  // Établissements : dans un rayon de 50 km autour d'Aix-en-Provence (PASSATION.md).
  {
    id: "etablissement-1",
    type: "etablissement",
    nom: "ESAT les Oliviers",
    ville: "Aix-en-Provence",
    secteurOuType: "ESAT",
    statut: "partenaire",
    coordonnees: "04 42 00 00 00",
    historique: [
      { id: "h4", date: "2025-10-03", canal: "visite", resume: "Visite avec la Fondation Lumis." },
      { id: "h5", date: "2025-11-10", canal: "mail", resume: "Confirmation de la livraison du matériel sportif." },
    ],
    actionsFinancees: [
      { id: "a2", libelle: "Matériel sportif adapté", montant: 2500, date: "2025-11-05" },
    ],
  },
  {
    id: "etablissement-2",
    type: "etablissement",
    nom: "FAM Terre Blanche",
    ville: "Gardanne",
    secteurOuType: "FAM",
    statut: "en_cours",
    coordonnees: "accueil@fam-terreblanche.example",
    historique: [
      { id: "h6", date: "2025-12-01", canal: "telephone", resume: "Présentation du projet de séjour adapté." },
    ],
    actionsFinancees: [],
  },
  {
    id: "etablissement-3",
    type: "etablissement",
    nom: "Foyer du Pays d'Aix",
    ville: "Vitrolles",
    secteurOuType: "Foyer",
    statut: "a_contacter",
    coordonnees: "04 42 11 22 33",
    historique: [],
    actionsFinancees: [],
  },
  {
    id: "etablissement-4",
    type: "etablissement",
    nom: "GEM Les Collines",
    ville: "Salon-de-Provence",
    secteurOuType: "GEM",
    statut: "a_contacter",
    coordonnees: "contact@gem-collines.example",
    historique: [],
    actionsFinancees: [],
  },
];

export function contactsParType(type: TypeContact): Contact[] {
  return CONTACTS.filter((c) => c.type === type);
}

export function trouverContact(id: string): Contact | undefined {
  return CONTACTS.find((c) => c.id === id);
}

export type NouveauContact = {
  type: TypeContact;
  nom: string;
  ville: string;
  secteurOuType: string;
  coordonnees: string;
};

export function estContactValide(contact: NouveauContact): boolean {
  return (
    contact.nom.trim().length > 0 &&
    contact.ville.trim().length > 0 &&
    contact.secteurOuType.trim().length > 0 &&
    contact.coordonnees.trim().length > 0
  );
}

export function creerContact(contact: NouveauContact): Contact {
  return {
    id: `${contact.type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type: contact.type,
    nom: contact.nom.trim(),
    ville: contact.ville.trim(),
    secteurOuType: contact.secteurOuType.trim(),
    coordonnees: contact.coordonnees.trim(),
    statut: "a_contacter",
    historique: [],
    actionsFinancees: [],
  };
}
