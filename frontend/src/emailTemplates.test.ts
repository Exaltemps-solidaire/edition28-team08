import { describe, expect, it } from "vitest";
import { genererEmail, genererLienMailto, TEMPLATES_PAR_DEFAUT, URL_SITE } from "./emailTemplates";
import type { Contact } from "./contacts";

const contact: Contact = {
  id: "mecene-test",
  type: "mecene",
  nom: "Fondation Test",
  ville: "Aix-en-Provence",
  secteurOuType: "Fondation",
  statut: "partenaire",
  coordonnees: "contact@fondation-test.example",
  historique: [],
  actionsFinancees: [{ id: "a1", libelle: "Matériel sportif", montant: 1000, date: "2026-01-01" }],
};

describe("genererEmail", () => {
  it("génère un mail de sensibilisation mentionnant le contact", () => {
    const email = genererEmail(TEMPLATES_PAR_DEFAUT, "sensibilisation", contact);
    expect(email.corps).toContain("Fondation Test");
  });

  it("génère un mail de relance qui rappelle les actions déjà financées", () => {
    const email = genererEmail(TEMPLATES_PAR_DEFAUT, "relance", contact);
    expect(email.corps).toContain("Matériel sportif");
  });

  it("génère un mail de remerciement avec l'action et le montant fournis", () => {
    const action = { id: "a2", libelle: "Séjour adapté", montant: 2500, date: "2026-02-01" };
    const email = genererEmail(TEMPLATES_PAR_DEFAUT, "remerciement", contact, action);
    expect(email.sujet).toContain("Séjour adapté");
    expect(email.corps).toContain((2500).toLocaleString("fr-FR"));
  });

  it("signe chaque modèle avec l'URL du site de l'association", () => {
    for (const id of ["sensibilisation", "relance", "remerciement"] as const) {
      expect(genererEmail(TEMPLATES_PAR_DEFAUT, id, contact).corps).toContain(URL_SITE);
    }
  });

  it("applique un modèle personnalisé fourni (admin)", () => {
    const modeles = TEMPLATES_PAR_DEFAUT.map((m) =>
      m.id === "sensibilisation" ? { ...m, sujet: "Sujet personnalisé pour {{nom}}" } : m,
    );
    const email = genererEmail(modeles, "sensibilisation", contact);
    expect(email.sujet).toBe("Sujet personnalisé pour Fondation Test");
  });
});

describe("genererLienMailto", () => {
  it("encode le destinataire, le sujet et le corps", () => {
    const lien = genererLienMailto("test@example.com", { sujet: "Sujet & test", corps: "Corps du mail" });
    expect(lien.startsWith("mailto:test%40example.com?")).toBe(true);
    expect(lien).toContain("subject=Sujet");
    expect(lien).toContain("body=Corps");
  });
});
