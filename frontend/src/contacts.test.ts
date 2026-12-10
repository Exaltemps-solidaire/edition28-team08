import { describe, expect, it } from "vitest";
import { CONTACTS, contactsParType, creerContact, estContactValide, groupeStatut, trouverContact } from "./contacts";

describe("contactsParType", () => {
  it("ne retourne que des mécènes pour le type mecene", () => {
    expect(contactsParType("mecene").every((c) => c.type === "mecene")).toBe(true);
    expect(contactsParType("mecene").length).toBeGreaterThan(0);
  });

  it("ne retourne que des établissements pour le type etablissement", () => {
    expect(contactsParType("etablissement").every((c) => c.type === "etablissement")).toBe(true);
    expect(contactsParType("etablissement").length).toBeGreaterThan(0);
  });

  it("couvre les deux types dans les données d'exemple", () => {
    const types = new Set(CONTACTS.map((c) => c.type));
    expect(types).toEqual(new Set(["mecene", "etablissement"]));
  });
});

describe("trouverContact", () => {
  it("retrouve un contact existant par son id", () => {
    expect(trouverContact("mecene-1")?.nom).toBe("Fondation Lumis");
  });

  it("retourne undefined pour un id inconnu", () => {
    expect(trouverContact("inconnu")).toBeUndefined();
  });
});

describe("estContactValide", () => {
  const base = { type: "mecene" as const, nom: "Test", ville: "Aix", secteurOuType: "Banque", coordonnees: "01" };

  it("refuse un champ vide", () => {
    expect(estContactValide({ ...base, nom: "  " })).toBe(false);
  });

  it("accepte un contact avec tous les champs renseignés", () => {
    expect(estContactValide(base)).toBe(true);
  });
});

describe("groupeStatut", () => {
  it("regroupe à_contacter et en_cours sous prospect", () => {
    expect(groupeStatut("a_contacter")).toBe("prospect");
    expect(groupeStatut("en_cours")).toBe("prospect");
  });

  it("garde partenaire à part", () => {
    expect(groupeStatut("partenaire")).toBe("partenaire");
  });
});

describe("creerContact", () => {
  it("initialise un nouveau contact à contacter, sans historique ni action", () => {
    const contact = creerContact({
      type: "etablissement",
      nom: "Nouveau Foyer",
      ville: "Aix",
      secteurOuType: "Foyer",
      coordonnees: "04 00 00 00 00",
    });
    expect(contact.statut).toBe("a_contacter");
    expect(contact.historique).toEqual([]);
    expect(contact.actionsFinancees).toEqual([]);
    expect(contact.id).toContain("etablissement-");
  });
});
