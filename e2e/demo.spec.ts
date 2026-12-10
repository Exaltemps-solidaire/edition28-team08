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
    await expect(page.getByRole("heading", { name: "Tableau de bord des contacts" })).toBeVisible();
  });

  await test.step("J'arrive sur le tableau de bord des contacts", async () => {
    await expect(page.getByRole("heading", { name: "Tableau de bord des contacts" })).toBeVisible();
    await expect(page.getByRole("tab", { name: /Prospects/ })).toBeVisible();
    await expect(page.getByRole("tab", { name: /Partenaires/ })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Mécènes/ })).toBeVisible();
    await expect(page.getByRole("heading", { name: /Établissements/ })).toBeVisible();
  });

  await test.step("Je consulte l'onglet Partenaires", async () => {
    await page.getByRole("tab", { name: /Partenaires/ }).click();
    await expect(page.getByText("ESAT les Oliviers")).toBeVisible();
  });

  await test.step("Mon profil est affiché dans la navbar", async () => {
    await expect(page.getByRole("combobox", { name: "Profil utilisé" })).toHaveText(/Trésorière/);
  });

  await test.step("J'ouvre la fiche contact d'un établissement", async () => {
    await page.getByText("ESAT les Oliviers").click();
    await expect(page.getByRole("heading", { name: "ESAT les Oliviers" })).toBeVisible();
    await expect(page.getByText(/Historique des échanges/)).toBeVisible();
    await expect(page.getByText(/Actions déjà financées/)).toBeVisible();
  });

  await test.step("J'ajoute une action financée", async () => {
    await page.getByLabel("Libellé de l'action").fill("Sortie culturelle");
    await page.getByLabel("Montant (€)").fill("400");
    await page.getByRole("button", { name: "Enregistrer" }).click();
    await expect(page.getByText("Sortie culturelle")).toBeVisible();
  });

  await test.step("Je choisis un modèle de mail de remerciement", async () => {
    await page.getByRole("combobox", { name: "Modèle de mail" }).click();
    await page.getByRole("option", { name: /Remerciement/ }).click();
    await expect(page.getByText(/merci pour votre soutien/)).toBeVisible();
  });

  await test.step("Je prépare l'envoi du mail", async () => {
    await page.getByLabel("Adresse du destinataire").fill("accueil@esat-oliviers.example");
    const lien = page.getByRole("link", { name: "Ouvrir dans ma messagerie" });
    await expect(lien).toHaveAttribute("href", /^mailto:/);
  });
});
