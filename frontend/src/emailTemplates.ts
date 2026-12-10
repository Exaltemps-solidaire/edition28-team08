import type { ActionFinancee } from "./actionsFinancees";
import type { Contact } from "./contacts";
import { PERSONAS } from "./personas";

// www.assophenix.fr : seule adresse de site trouvée dans la passation (plaquette-offre.md).
// Signataire : le fondateur, seul rôle de direction présent dans la passation (pas de
// « président » dans les personas) — à confirmer auprès des cadreurs si un autre intitulé
// est attendu.
export const URL_SITE = "https://www.assophenix.fr";

function genererSignature(): string {
  const fondateur = PERSONAS.find((p) => p.id === "fondateur");
  const nom = fondateur?.nom ?? "Le fondateur";
  return `${nom}\nFondateur, Association Phénix\n${URL_SITE}`;
}

export type IdTemplate = string;

export type ModeleMail = { id: IdTemplate; libelle: string; sujet: string; corps: string };

export function creerIdTemplate(): IdTemplate {
  return `perso-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

// Modèles éditables depuis le menu d'administration (TemplatesContext). Les variables
// {{...}} sont substituées à l'envoi avec les données du contact (voir construireVariables).
export const TEMPLATES_PAR_DEFAUT: ModeleMail[] = [
  {
    id: "sensibilisation",
    libelle: "Campagne de sensibilisation (nouveau mécène)",
    sujet: "Phénix : faire rayonner le sport adapté dans le Pays d'Aix",
    corps: `Bonjour,

Phénix est une association du Pays d'Aix qui propose des activités sportives, culturelles et de loisirs adaptées aux personnes en situation de handicap mental ou de troubles psychiques, en établissement comme à domicile.

Chaque semaine, nos éducateurs spécialisés accompagnent une centaine de personnes en petits groupes, pour un encadrement de qualité et des conditions de sécurité adaptées.

Nous recherchons aujourd'hui des mécènes pour soutenir durablement ces actions et permettre à davantage de personnes d'en bénéficier. Nous serions ravis d'échanger avec {{nom}} sur une opportunité de mécénat qui fasse sens pour vous.

Bien cordialement,
{{signature}}`,
  },
  {
    id: "relance",
    libelle: "Relance d'un partenaire (réitérer le soutien)",
    sujet: "Phénix : poursuivre ensemble notre action auprès de {{nom}}",
    corps: `Bonjour,

{{rappel}}

Les besoins de l'association restent importants : nos petits groupes coûtent cher par participant, et la demande dépasse nos capacités actuelles. Nous aimerions savoir si {{nom}} souhaiterait réitérer son soutien cette année, sur une action de votre choix.

Nous pouvons vous proposer un temps d'échange pour présenter nos prochaines actions et l'impact de votre engagement.

Bien cordialement,
{{signature}}`,
  },
  {
    id: "remerciement",
    libelle: "Remerciement pour une action financée",
    sujet: "Phénix : merci pour votre soutien — {{action}}",
    corps: `Bonjour,

Au nom de toute l'équipe de Phénix, nous tenons à vous remercier chaleureusement pour votre soutien de {{montant}}, qui a permis de financer : {{action}}.

Grâce à {{nom}}, nos éducateurs ont pu proposer cette action dans de bonnes conditions aux personnes que nous accompagnons.

Nous aurons à cœur de vous tenir informé·e de l'impact concret de ce financement.

Avec toute notre gratitude,
{{signature}}`,
  },
];

export type Email = { sujet: string; corps: string };

function rappelActions(contact: Contact): string {
  return contact.actionsFinancees.length > 0
    ? `Grâce à votre soutien, nous avons pu financer : ${contact.actionsFinancees.map((a) => a.libelle).join(", ")}.`
    : "Votre soutien a déjà beaucoup compté pour nous.";
}

export function construireVariables(contact: Contact, action?: ActionFinancee): Record<string, string> {
  return {
    nom: contact.nom,
    rappel: rappelActions(contact),
    action: action?.libelle ?? "votre contribution",
    montant: action ? `${action.montant.toLocaleString("fr-FR")} €` : "votre don",
    signature: genererSignature(),
    url: URL_SITE,
  };
}

function substituer(texte: string, variables: Record<string, string>): string {
  return texte.replace(/\{\{(\w+)\}\}/g, (_, cle: string) => variables[cle] ?? "");
}

export function appliquerModele(modele: ModeleMail, variables: Record<string, string>): Email {
  return { sujet: substituer(modele.sujet, variables), corps: substituer(modele.corps, variables) };
}

export function genererEmail(modeles: ModeleMail[], id: IdTemplate, contact: Contact, action?: ActionFinancee): Email {
  const modele = modeles.find((m) => m.id === id);
  if (!modele) {
    return { sujet: "", corps: "" };
  }
  return appliquerModele(modele, construireVariables(contact, action));
}

export function genererLienMailto(destinataire: string, email: Email): string {
  const parametres = new URLSearchParams({ subject: email.sujet, body: email.corps });
  return `mailto:${encodeURIComponent(destinataire)}?${parametres.toString()}`;
}
