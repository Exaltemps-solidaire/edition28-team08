// Les personas du scénario (PASSATION.md : « Les utilisateurs : pas de connexion »).
// Pas de compte, pas de mot de passe : on choisit un rôle dans cette liste fixe.
// Seuls les acteurs qui opèrent l'outil sont des personas : mécène et établissement
// sont des bénéficiaires passifs (ils choisissent par mail/téléphone, hors de l'outil).
export type Persona = {
  id: string;
  nom: string;
  role: string;
};

export const PERSONAS: Persona[] = [
  { id: "tresoriere", nom: "Camille", role: "Trésorière" },
  { id: "fondateur", nom: "Marc", role: "Fondateur" },
];

export function trouverPersona(id: string): Persona | undefined {
  return PERSONAS.find((p) => p.id === id);
}
