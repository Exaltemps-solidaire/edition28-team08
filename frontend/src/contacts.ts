// Données d'exemple fictives (PASSATION.md : aucune donnée réelle, coordonnées d'accueil
// des organismes uniquement, jamais une coordonnée personnelle d'un financeur).

export type TypeContact = "mecene" | "etablissement";

export type StatutContact = "a_contacter" | "en_cours" | "partenaire";

export type Contact = {
  id: string;
  type: TypeContact;
  nom: string;
  ville: string;
  // Secteur d'activité pour un mécène, type de structure médico-sociale pour un établissement.
  secteurOuType: string;
  statut: StatutContact;
  coordonnees: string;
};

export const LIBELLES_STATUT: Record<StatutContact, string> = {
  a_contacter: "À contacter",
  en_cours: "En cours",
  partenaire: "Partenaire",
};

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
  },
  {
    id: "mecene-2",
    type: "mecene",
    nom: "Banque Régionale du Sud",
    ville: "Marseille",
    secteurOuType: "Banque",
    statut: "en_cours",
    coordonnees: "contact@banque-sud.example",
  },
  {
    id: "mecene-3",
    type: "mecene",
    nom: "Atelier Dorval",
    ville: "Nantes",
    secteurOuType: "Artisanat",
    statut: "a_contacter",
    coordonnees: "02 34 56 78 90",
  },
  {
    id: "mecene-4",
    type: "mecene",
    nom: "Groupe Ferréol",
    ville: "Lille",
    secteurOuType: "Industrie",
    statut: "a_contacter",
    coordonnees: "accueil@groupe-ferreol.example",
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
  },
  {
    id: "etablissement-2",
    type: "etablissement",
    nom: "FAM Terre Blanche",
    ville: "Gardanne",
    secteurOuType: "FAM",
    statut: "en_cours",
    coordonnees: "accueil@fam-terreblanche.example",
  },
  {
    id: "etablissement-3",
    type: "etablissement",
    nom: "Foyer du Pays d'Aix",
    ville: "Vitrolles",
    secteurOuType: "Foyer",
    statut: "a_contacter",
    coordonnees: "04 42 11 22 33",
  },
  {
    id: "etablissement-4",
    type: "etablissement",
    nom: "GEM Les Collines",
    ville: "Salon-de-Provence",
    secteurOuType: "GEM",
    statut: "a_contacter",
    coordonnees: "contact@gem-collines.example",
  },
];

export function contactsParType(type: TypeContact): Contact[] {
  return CONTACTS.filter((c) => c.type === type);
}
