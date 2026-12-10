import { describe, expect, it } from "vitest";
import { PERSONAS, trouverPersona } from "./personas";

describe("trouverPersona", () => {
  it("retrouve un persona connu par son identifiant", () => {
    expect(trouverPersona("tresoriere")?.role).toBe("Trésorière");
  });

  it("renvoie undefined pour un identifiant inconnu", () => {
    expect(trouverPersona("inconnu")).toBeUndefined();
  });

  it("propose un persona par rôle du scénario", () => {
    const roles = PERSONAS.map((p) => p.role);
    expect(roles).toEqual(
      expect.arrayContaining(["Trésorière", "Fondateur", "Mécène", "Établissement"]),
    );
  });
});
