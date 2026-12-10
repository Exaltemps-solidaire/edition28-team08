"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Checkbox,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  InputLabel,
  List,
  ListItem,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { usePersona } from "../../PersonaContext";
import { useContacts } from "../../ContactsContext";
import { useTemplates } from "../../TemplatesContext";
import { genererEmail, genererLienMailto, type IdTemplate } from "../../emailTemplates";
import {
  estContactValide,
  groupeStatut,
  LIBELLES_STATUT,
  type Contact,
  type GroupeStatut,
  type StatutContact,
  type TypeContact,
} from "../../contacts";

const COULEUR_STATUT: Record<StatutContact, "default" | "warning" | "success"> = {
  a_contacter: "default",
  en_cours: "warning",
  partenaire: "success",
};

const LIBELLES_TYPE: Record<TypeContact, string> = {
  mecene: "mécène",
  etablissement: "établissement",
};

const LIBELLES_TYPE_PLURIEL: Record<TypeContact, string> = {
  mecene: "Mécènes",
  etablissement: "Établissements",
};

function ListeContacts({
  contacts,
  onOuvrir,
  onSupprimer,
}: {
  contacts: Contact[];
  onOuvrir: (id: string) => void;
  onSupprimer: (id: string) => void;
}) {
  if (contacts.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Aucun contact dans cette catégorie.
      </Typography>
    );
  }
  return (
    <Stack spacing={2} sx={{ mb: 3 }}>
      {contacts.map((contact) => (
        <Card key={contact.id} variant="outlined">
          <CardActionArea onClick={() => onOuvrir(contact.id)}>
            <CardContent>
              <Stack direction="row" spacing={2} sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                <Box>
                  <Typography variant="h6" component="h3">
                    {contact.nom}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {contact.secteurOuType} · {contact.ville}
                  </Typography>
                </Box>
                <Chip label={LIBELLES_STATUT[contact.statut]} color={COULEUR_STATUT[contact.statut]} size="small" />
              </Stack>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {contact.coordonnees} (à vérifier)
              </Typography>
            </CardContent>
          </CardActionArea>
          <Stack direction="row" sx={{ justifyContent: "flex-end", px: 1, pb: 1 }}>
            <Button
              size="small"
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                onSupprimer(contact.id);
              }}
            >
              Supprimer
            </Button>
          </Stack>
        </Card>
      ))}
    </Stack>
  );
}

function DialogueCampagne({ contacts, ouvert, onFermer }: { contacts: Contact[]; ouvert: boolean; onFermer: () => void }) {
  const { templates } = useTemplates();
  const [templateId, setTemplateId] = useState<IdTemplate>("");
  const [selectionnes, setSelectionnes] = useState<Record<string, boolean>>({});
  const [destinataires, setDestinataires] = useState<Record<string, string>>({});
  const [filtreStatut, setFiltreStatut] = useState<StatutContact | "tous">("tous");
  const [filtreType, setFiltreType] = useState<TypeContact | "tous">("tous");

  useEffect(() => {
    if (ouvert && !templateId && templates.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTemplateId(templates[0].id);
    }
  }, [ouvert, templateId, templates]);

  function destinataire(contact: Contact): string {
    return destinataires[contact.id] ?? (contact.coordonnees.includes("@") ? contact.coordonnees : "");
  }

  function basculerSelection(id: string) {
    setSelectionnes((precedent) => ({ ...precedent, [id]: !precedent[id] }));
  }

  function fermer() {
    setSelectionnes({});
    setFiltreStatut("tous");
    setFiltreType("tous");
    onFermer();
  }

  const contactsFiltres = contacts.filter(
    (c) => (filtreStatut === "tous" || c.statut === filtreStatut) && (filtreType === "tous" || c.type === filtreType),
  );
  const tousSelectionnes = contactsFiltres.length > 0 && contactsFiltres.every((c) => selectionnes[c.id]);

  function basculerSelectionnerTout() {
    setSelectionnes((precedent) => {
      const suivant = { ...precedent };
      for (const c of contactsFiltres) {
        suivant[c.id] = !tousSelectionnes;
      }
      return suivant;
    });
  }

  const contactsChoisis = contacts.filter((c) => selectionnes[c.id]);

  return (
    <Dialog open={ouvert} onClose={fermer} fullWidth maxWidth="sm">
      <DialogTitle>Créer une campagne de mail</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <FormControl size="small" fullWidth>
            <InputLabel id="label-template-campagne">Modèle de mail</InputLabel>
            <Select
              labelId="label-template-campagne"
              label="Modèle de mail"
              value={templateId}
              onChange={(e: SelectChangeEvent) => setTemplateId(e.target.value)}
            >
              {templates.map((t) => (
                <MenuItem key={t.id} value={t.id}>
                  {t.libelle}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Stack direction="row" spacing={2}>
            <FormControl size="small" fullWidth>
              <InputLabel id="label-filtre-statut">Statut</InputLabel>
              <Select
                labelId="label-filtre-statut"
                label="Statut"
                value={filtreStatut}
                onChange={(e: SelectChangeEvent) => setFiltreStatut(e.target.value as StatutContact | "tous")}
              >
                <MenuItem value="tous">Tous les statuts</MenuItem>
                {(Object.keys(LIBELLES_STATUT) as StatutContact[]).map((s) => (
                  <MenuItem key={s} value={s}>
                    {LIBELLES_STATUT[s]}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" fullWidth>
              <InputLabel id="label-filtre-type">Type</InputLabel>
              <Select
                labelId="label-filtre-type"
                label="Type"
                value={filtreType}
                onChange={(e: SelectChangeEvent) => setFiltreType(e.target.value as TypeContact | "tous")}
              >
                <MenuItem value="tous">Tous les types</MenuItem>
                {(Object.keys(LIBELLES_TYPE) as TypeContact[]).map((t) => (
                  <MenuItem key={t} value={t}>
                    {LIBELLES_TYPE_PLURIEL[t]}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="subtitle2">Destinataires ({contactsFiltres.length})</Typography>
            <FormControlLabel
              control={<Checkbox checked={tousSelectionnes} onChange={basculerSelectionnerTout} />}
              label="Tout sélectionner"
            />
          </Stack>
          <List dense sx={{ maxHeight: 220, overflow: "auto" }}>
            {contactsFiltres.map((contact) => (
              <ListItem key={contact.id} disableGutters>
                <FormControlLabel
                  control={
                    <Checkbox checked={!!selectionnes[contact.id]} onChange={() => basculerSelection(contact.id)} />
                  }
                  label={`${contact.nom} — ${LIBELLES_TYPE[contact.type]} — ${LIBELLES_STATUT[contact.statut]}`}
                />
              </ListItem>
            ))}
          </List>

          {templateId && contactsChoisis.length > 0 && (
            <Stack spacing={2}>
              {contactsChoisis.map((contact) => {
                const email = genererEmail(templates, templateId, contact);
                const lienMailto = genererLienMailto(destinataire(contact), email);
                return (
                  <Card key={contact.id} variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                        {contact.nom}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: "center" }}>
                        <TextField
                          label="Destinataire"
                          value={destinataire(contact)}
                          onChange={(e) =>
                            setDestinataires((precedent) => ({ ...precedent, [contact.id]: e.target.value }))
                          }
                          size="small"
                          fullWidth
                        />
                        <Button
                          variant="contained"
                          component="a"
                          href={lienMailto}
                          disabled={!destinataire(contact).trim()}
                          sx={{ whiteSpace: "nowrap" }}
                        >
                          Ouvrir
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={fermer}>Fermer</Button>
      </DialogActions>
    </Dialog>
  );
}

export default function Contacts() {
  const router = useRouter();
  const { personaId, pret } = usePersona();
  const { contacts, ajouterContact, supprimerContact } = useContacts();
  const [ongletStatut, setOngletStatut] = useState<GroupeStatut>("prospect");
  const [dialogueOuvert, setDialogueOuvert] = useState(false);
  const [typeFormulaire, setTypeFormulaire] = useState<TypeContact>("mecene");
  const [campagneOuverte, setCampagneOuverte] = useState(false);
  const [nom, setNom] = useState("");
  const [ville, setVille] = useState("");
  const [secteurOuType, setSecteurOuType] = useState("");
  const [coordonnees, setCoordonnees] = useState("");

  useEffect(() => {
    if (pret && !personaId) {
      router.replace("/");
    }
  }, [pret, personaId, router]);

  if (!pret || !personaId) {
    return null;
  }

  const contactsGroupe = contacts.filter((c) => groupeStatut(c.statut) === ongletStatut);
  const nouveauContact = { type: typeFormulaire, nom, ville, secteurOuType, coordonnees };
  const peutEnregistrer = estContactValide(nouveauContact);

  function ouvrirFiche(id: string) {
    router.push(`/contacts/fiche?id=${id}`);
  }

  function ouvrirDialogue(type: TypeContact) {
    setTypeFormulaire(type);
    setDialogueOuvert(true);
  }

  function fermerDialogue() {
    setDialogueOuvert(false);
    setNom("");
    setVille("");
    setSecteurOuType("");
    setCoordonnees("");
  }

  function enregistrerContact() {
    if (!peutEnregistrer) {
      return;
    }
    ajouterContact(nouveauContact);
    fermerDialogue();
  }

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h1" sx={{ fontSize: 28 }}>
          Tableau de bord des contacts
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={() => ouvrirDialogue("mecene")}>
            Ajouter un mécène
          </Button>
          <Button variant="outlined" onClick={() => ouvrirDialogue("etablissement")}>
            Ajouter un établissement
          </Button>
          <Button variant="contained" onClick={() => setCampagneOuverte(true)}>
            Créer une campagne
          </Button>
        </Stack>
      </Stack>

      <Tabs value={ongletStatut} onChange={(_, valeur: GroupeStatut) => setOngletStatut(valeur)} sx={{ mb: 3 }}>
        <Tab
          label={`Prospects (${contacts.filter((c) => groupeStatut(c.statut) === "prospect").length})`}
          value="prospect"
        />
        <Tab
          label={`Partenaires (${contacts.filter((c) => groupeStatut(c.statut) === "partenaire").length})`}
          value="partenaire"
        />
      </Tabs>

      {(["mecene", "etablissement"] as const).map((type) => (
        <Box key={type} sx={{ mb: 2 }}>
          <Typography variant="h2" sx={{ fontSize: 18, mb: 1 }}>
            {LIBELLES_TYPE_PLURIEL[type]} ({contactsGroupe.filter((c) => c.type === type).length})
          </Typography>
          <ListeContacts
            contacts={contactsGroupe.filter((c) => c.type === type)}
            onOuvrir={ouvrirFiche}
            onSupprimer={supprimerContact}
          />
        </Box>
      ))}

      <Dialog open={dialogueOuvert} onClose={fermerDialogue} fullWidth maxWidth="xs">
        <DialogTitle>Ajouter un {LIBELLES_TYPE[typeFormulaire]}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Nom" value={nom} onChange={(e) => setNom(e.target.value)} size="small" fullWidth />
            <TextField label="Ville" value={ville} onChange={(e) => setVille(e.target.value)} size="small" fullWidth />
            <TextField
              label={typeFormulaire === "mecene" ? "Secteur d'activité" : "Type d'établissement"}
              value={secteurOuType}
              onChange={(e) => setSecteurOuType(e.target.value)}
              size="small"
              fullWidth
            />
            <TextField
              label="Coordonnées"
              value={coordonnees}
              onChange={(e) => setCoordonnees(e.target.value)}
              size="small"
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={fermerDialogue}>Annuler</Button>
          <Button variant="contained" onClick={enregistrerContact} disabled={!peutEnregistrer}>
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>

      <DialogueCampagne contacts={contacts} ouvert={campagneOuverte} onFermer={() => setCampagneOuverte(false)} />
    </Container>
  );
}
