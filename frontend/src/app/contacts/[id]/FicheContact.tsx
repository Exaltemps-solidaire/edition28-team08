"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { usePersona } from "../../../PersonaContext";
import { LIBELLES_STATUT, type Contact, type StatutContact } from "../../../contacts";
import { creerActionFinancee, estValide, totalFinance, type ActionFinancee } from "../../../actionsFinancees";
import { TEMPLATES, genererEmail, genererLienMailto, type IdTemplate } from "../../../emailTemplates";

const COULEUR_STATUT: Record<StatutContact, "default" | "warning" | "success"> = {
  a_contacter: "default",
  en_cours: "warning",
  partenaire: "success",
};

const LIBELLES_CANAL: Record<Contact["historique"][number]["canal"], string> = {
  mail: "Mail",
  telephone: "Téléphone",
  visite: "Visite",
};

function cleStockage(contactId: string): string {
  return `phenix-actions-${contactId}`;
}

export default function FicheContact({ contact }: { contact: Contact }) {
  const router = useRouter();
  const { personaId, pret } = usePersona();
  const [actionsAjoutees, setActionsAjoutees] = useState<ActionFinancee[]>([]);
  const [libelle, setLibelle] = useState("");
  const [montant, setMontant] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [templateId, setTemplateId] = useState<IdTemplate>("sensibilisation");
  const [actionChoisieId, setActionChoisieId] = useState("");
  const [destinataire, setDestinataire] = useState(contact.coordonnees.includes("@") ? contact.coordonnees : "");

  useEffect(() => {
    if (pret && !personaId) {
      router.replace("/");
      return;
    }
    const brut = window.localStorage.getItem(cleStockage(contact.id));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActionsAjoutees(brut ? (JSON.parse(brut) as ActionFinancee[]) : []);
  }, [pret, personaId, router, contact.id]);

  if (!pret || !personaId) {
    return null;
  }

  const actions = [...contact.actionsFinancees, ...actionsAjoutees];
  const actionPourTemplate = actions.find((a) => a.id === actionChoisieId) ?? actions[0];
  const email = genererEmail(templateId, contact, templateId === "remerciement" ? actionPourTemplate : undefined);
  const lienMailto = genererLienMailto(destinataire, email);

  function ajouterAction() {
    const montantNombre = Number(montant);
    if (!estValide(libelle, montantNombre)) {
      setErreur("Indiquez un libellé et un montant supérieur à 0.");
      return;
    }
    const nouvelleAction = creerActionFinancee(libelle, montantNombre, new Date().toISOString().slice(0, 10));
    const misesAJour = [...actionsAjoutees, nouvelleAction];
    setActionsAjoutees(misesAJour);
    window.localStorage.setItem(cleStockage(contact.id), JSON.stringify(misesAJour));
    setLibelle("");
    setMontant("");
    setErreur(null);
  }

  return (
    <Container component="main" maxWidth="sm" sx={{ py: 4 }}>
      <Button variant="text" onClick={() => router.push("/contacts")} sx={{ mb: 2 }}>
        ← Retour au tableau de bord
      </Button>

      <Stack direction="row" spacing={2} sx={{ justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
        <Box>
          <Typography variant="h1" sx={{ fontSize: 28 }}>
            {contact.nom}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {contact.secteurOuType} · {contact.ville}
          </Typography>
        </Box>
        <Chip label={LIBELLES_STATUT[contact.statut]} color={COULEUR_STATUT[contact.statut]} size="small" />
      </Stack>

      <Typography sx={{ mb: 3 }}>{contact.coordonnees} (à vérifier)</Typography>

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h2" sx={{ fontSize: 20, mb: 1 }}>
        Historique des échanges
      </Typography>
      {contact.historique.length === 0 ? (
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Aucun échange enregistré pour le moment.
        </Typography>
      ) : (
        <List dense sx={{ mb: 3 }}>
          {contact.historique.map((h) => (
            <ListItem key={h.id} disableGutters>
              <ListItemText primary={`${h.date} — ${LIBELLES_CANAL[h.canal]}`} secondary={h.resume} />
            </ListItem>
          ))}
        </List>
      )}

      <Divider sx={{ mb: 2 }} />

      <Typography variant="h2" sx={{ fontSize: 20, mb: 1 }}>
        Actions déjà financées
      </Typography>
      {actions.length === 0 ? (
        <Typography color="text.secondary" sx={{ mb: 2 }}>
          Aucune action financée pour le moment.
        </Typography>
      ) : (
        <List dense sx={{ mb: 1 }}>
          {actions.map((a) => (
            <ListItem key={a.id} disableGutters>
              <ListItemText primary={a.libelle} secondary={`${a.date} — ${a.montant.toLocaleString("fr-FR")} €`} />
            </ListItem>
          ))}
        </List>
      )}
      <Typography sx={{ mb: 3 }}>
        <strong>Total financé : {totalFinance(actions).toLocaleString("fr-FR")} €</strong>
      </Typography>

      <Card variant="outlined">
        <CardContent>
          <Typography variant="h2" sx={{ fontSize: 16, mb: 2 }}>
            Ajouter une action financée
          </Typography>
          <Stack spacing={2}>
            <TextField
              label="Libellé de l'action"
              value={libelle}
              onChange={(e) => setLibelle(e.target.value)}
              size="small"
              fullWidth
            />
            <TextField
              label="Montant (€)"
              type="number"
              value={montant}
              onChange={(e) => setMontant(e.target.value)}
              size="small"
              fullWidth
            />
            {erreur && (
              <Typography color="error" variant="body2">
                {erreur}
              </Typography>
            )}
            <Button variant="contained" onClick={ajouterAction}>
              Enregistrer
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ mt: 2 }}>
        <CardContent>
          <Typography variant="h2" sx={{ fontSize: 16, mb: 2 }}>
            Envoyer un mail
          </Typography>
          <Stack spacing={2}>
            <FormControl size="small" fullWidth>
              <InputLabel id="label-template">Modèle de mail</InputLabel>
              <Select
                labelId="label-template"
                label="Modèle de mail"
                value={templateId}
                onChange={(e: SelectChangeEvent) => setTemplateId(e.target.value as IdTemplate)}
              >
                {TEMPLATES.map((t) => (
                  <MenuItem key={t.id} value={t.id}>
                    {t.libelle}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {templateId === "remerciement" &&
              (actions.length === 0 ? (
                <Typography color="text.secondary" variant="body2">
                  Ajoutez d&apos;abord une action financée pour générer un remerciement.
                </Typography>
              ) : (
                <FormControl size="small" fullWidth>
                  <InputLabel id="label-action">Action à remercier</InputLabel>
                  <Select
                    labelId="label-action"
                    label="Action à remercier"
                    value={actionPourTemplate?.id ?? ""}
                    onChange={(e: SelectChangeEvent) => setActionChoisieId(e.target.value)}
                  >
                    {actions.map((a) => (
                      <MenuItem key={a.id} value={a.id}>
                        {a.libelle} — {a.montant.toLocaleString("fr-FR")} €
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              ))}

            <TextField
              label="Adresse du destinataire"
              value={destinataire}
              onChange={(e) => setDestinataire(e.target.value)}
              size="small"
              fullWidth
              helperText="Coordonnées de l'organisme à vérifier avant envoi."
            />

            <Box sx={{ bgcolor: "grey.50", p: 2, borderRadius: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1 }}>
                {email.sujet}
              </Typography>
              <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                {email.corps}
              </Typography>
            </Box>

            <Button
              variant="contained"
              component="a"
              href={lienMailto}
              disabled={!destinataire.trim()}
            >
              Ouvrir dans ma messagerie
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
