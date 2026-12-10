// Une action déjà financée par un contact (mécène ou établissement bénéficiaire).
export type ActionFinancee = {
  id: string;
  libelle: string;
  montant: number;
  date: string;
};

export function estValide(libelle: string, montant: number): boolean {
  return libelle.trim().length > 0 && Number.isFinite(montant) && montant > 0;
}

export function totalFinance(actions: ActionFinancee[]): number {
  return actions.reduce((somme, a) => somme + a.montant, 0);
}

export function creerActionFinancee(libelle: string, montant: number, date: string): ActionFinancee {
  return {
    id: `action-${date}-${Math.random().toString(36).slice(2, 8)}`,
    libelle: libelle.trim(),
    montant,
    date,
  };
}
