// Les personas du scénario (PASSATION.md : « Les utilisateurs : pas de connexion »).
// Pas de compte, pas de mot de passe : on choisit un rôle dans cette liste fixe.
export type Persona = {
  id: string;
  nom: string;
  role: string;
};

export const PERSONAS: Persona[] = [
  { id: "tresoriere", nom: "Camille", role: "Trésorière" },
  { id: "fondateur", nom: "Marc", role: "Fondateur" },
  { id: "mecene", nom: "Entreprise Lumina", role: "Mécène" },
  { id: "etablissement", nom: "FAM Les Oliviers", role: "Établissement" },
];

export function trouverPersona(id: string): Persona | undefined {
  return PERSONAS.find((p) => p.id === id);
}
