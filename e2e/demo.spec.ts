import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je choisis mon rôle : la trésorière", async () => {
    await expect(page.getByRole("heading", { name: "Qui êtes-vous ?" })).toBeVisible();
    await page.getByRole("button", { name: /Trésorière/ }).click();
    await expect(page.getByText(/Connecté·e en tant que/)).toBeVisible();
  });

  await test.step("J'arrive sur le tableau de bord des contacts", async () => {
    await expect(page.getByRole("heading", { name: "Tableau de bord des contacts" })).toBeVisible();
    await expect(page.getByRole("tab", { name: /Mécènes/ })).toBeVisible();
    await expect(page.getByRole("tab", { name: /Établissements/ })).toBeVisible();
  });

  await test.step("Je consulte l'onglet Établissements", async () => {
    await page.getByRole("tab", { name: /Établissements/ }).click();
    await expect(page.getByText("ESAT les Oliviers")).toBeVisible();
  });
});
