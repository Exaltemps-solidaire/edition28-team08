"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { usePersona } from "../../PersonaContext";
import { useContacts } from "../../ContactsContext";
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

function ListeContacts({ contacts, onOuvrir }: { contacts: Contact[]; onOuvrir: (id: string) => void }) {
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
        </Card>
      ))}
    </Stack>
  );
}

export default function Contacts() {
  const router = useRouter();
  const { personaId, pret } = usePersona();
  const { contacts, ajouterContact } = useContacts();
  const [ongletStatut, setOngletStatut] = useState<GroupeStatut>("prospect");
  const [dialogueOuvert, setDialogueOuvert] = useState(false);
  const [typeFormulaire, setTypeFormulaire] = useState<TypeContact>("mecene");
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
          <ListeContacts contacts={contactsGroupe.filter((c) => c.type === type)} onOuvrir={ouvrirFiche} />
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
    </Container>
  );
}
