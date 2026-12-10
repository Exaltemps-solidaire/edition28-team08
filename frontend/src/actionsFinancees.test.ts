import { describe, expect, it } from "vitest";
import { creerActionFinancee, estValide, totalFinance } from "./actionsFinancees";

describe("estValide", () => {
  it("refuse un libellé vide", () => {
    expect(estValide("   ", 100)).toBe(false);
  });

  it("refuse un montant nul ou négatif", () => {
    expect(estValide("Don ponctuel", 0)).toBe(false);
    expect(estValide("Don ponctuel", -50)).toBe(false);
  });

  it("accepte un libellé et un montant positif", () => {
    expect(estValide("Don ponctuel", 500)).toBe(true);
  });
});

describe("totalFinance", () => {
  it("additionne les montants des actions", () => {
    const actions = [
      creerActionFinancee("Matériel sportif", 300, "2026-01-10"),
      creerActionFinancee("Séjour adapté", 1200, "2026-03-02"),
    ];
    expect(totalFinance(actions)).toBe(1500);
  });

  it("retourne 0 pour une liste vide", () => {
    expect(totalFinance([])).toBe(0);
  });
});
