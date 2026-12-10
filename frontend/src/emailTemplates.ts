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

export type IdTemplate = "sensibilisation" | "relance" | "remerciement";

export const TEMPLATES: { id: IdTemplate; libelle: string }[] = [
  { id: "sensibilisation", libelle: "Campagne de sensibilisation (nouveau mécène)" },
  { id: "relance", libelle: "Relance d'un partenaire (réitérer le soutien)" },
  { id: "remerciement", libelle: "Remerciement pour une action financée" },
];

export type Email = { sujet: string; corps: string };

export function genererEmail(id: IdTemplate, contact: Contact, action?: ActionFinancee): Email {
  switch (id) {
    case "sensibilisation":
      return genererSensibilisation(contact);
    case "relance":
      return genererRelance(contact);
    case "remerciement":
      return genererRemerciement(contact, action);
  }
}

function genererSensibilisation(contact: Contact): Email {
  return {
    sujet: "Phénix : faire rayonner le sport adapté dans le Pays d'Aix",
    corps: `Bonjour,

Phénix est une association du Pays d'Aix qui propose des activités sportives, culturelles et de loisirs adaptées aux personnes en situation de handicap mental ou de troubles psychiques, en établissement comme à domicile.

Chaque semaine, nos éducateurs spécialisés accompagnent une centaine de personnes en petits groupes, pour un encadrement de qualité et des conditions de sécurité adaptées.

Nous recherchons aujourd'hui des mécènes pour soutenir durablement ces actions et permettre à davantage de personnes d'en bénéficier. Nous serions ravis d'échanger avec ${contact.nom} sur une opportunité de mécénat qui fasse sens pour vous.

Bien cordialement,
${genererSignature()}`,
  };
}

function genererRelance(contact: Contact): Email {
  const actions = contact.actionsFinancees;
  const rappel =
    actions.length > 0
      ? `Grâce à votre soutien, nous avons pu financer : ${actions.map((a) => a.libelle).join(", ")}.`
      : "Votre soutien a déjà beaucoup compté pour nous.";

  return {
    sujet: `Phénix : poursuivre ensemble notre action auprès de ${contact.nom}`,
    corps: `Bonjour,

${rappel}

Les besoins de l'association restent importants : nos petits groupes coûtent cher par participant, et la demande dépasse nos capacités actuelles. Nous aimerions savoir si ${contact.nom} souhaiterait réitérer son soutien cette année, sur une action de votre choix.

Nous pouvons vous proposer un temps d'échange pour présenter nos prochaines actions et l'impact de votre engagement.

Bien cordialement,
${genererSignature()}`,
  };
}

function genererRemerciement(contact: Contact, action?: ActionFinancee): Email {
  const libelleAction = action?.libelle ?? "votre contribution";
  const montant = action ? `${action.montant.toLocaleString("fr-FR")} €` : "votre don";

  return {
    sujet: `Phénix : merci pour votre soutien — ${libelleAction}`,
    corps: `Bonjour,

Au nom de toute l'équipe de Phénix, nous tenons à vous remercier chaleureusement pour votre soutien de ${montant}, qui a permis de financer : ${libelleAction}.

Grâce à ${contact.nom}, nos éducateurs ont pu proposer cette action dans de bonnes conditions aux personnes que nous accompagnons.

Nous aurons à cœur de vous tenir informé·e de l'impact concret de ce financement.

Avec toute notre gratitude,
${genererSignature()}`,
  };
}

export function genererLienMailto(destinataire: string, email: Email): string {
  const parametres = new URLSearchParams({ subject: email.sujet, body: email.corps });
  return `mailto:${encodeURIComponent(destinataire)}?${parametres.toString()}`;
}
