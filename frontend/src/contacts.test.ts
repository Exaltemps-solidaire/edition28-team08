import { describe, expect, it } from "vitest";
import { CONTACTS, contactsParType, trouverContact } from "./contacts";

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
