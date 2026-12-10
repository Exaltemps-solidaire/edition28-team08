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
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { trouverPersona } from "../../personas";
import { LIBELLES_STATUT, contactsParType, type StatutContact, type TypeContact } from "../../contacts";

const CLE_STOCKAGE = "phenix-persona";

const COULEUR_STATUT: Record<StatutContact, "default" | "warning" | "success"> = {
  a_contacter: "default",
  en_cours: "warning",
  partenaire: "success",
};

export default function Contacts() {
  const router = useRouter();
  const [personaId, setPersonaId] = useState<string | null>(null);
  const [onglet, setOnglet] = useState<TypeContact>("mecene");

  useEffect(() => {
    const id = window.localStorage.getItem(CLE_STOCKAGE);
    if (!id) {
      router.replace("/");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPersonaId(id);
  }, [router]);

  function changerDeRole() {
    window.localStorage.removeItem(CLE_STOCKAGE);
    router.push("/");
  }

  const persona = personaId ? trouverPersona(personaId) : undefined;
  if (!persona) {
    return null;
  }

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      <Stack
        direction="row"
        spacing={2}
        sx={{ mb: 3, justifyContent: "space-between", alignItems: "center" }}
      >
        <Typography>
          Connecté·e en tant que <strong>{persona.nom}</strong> ({persona.role})
        </Typography>
        <Button variant="outlined" size="small" onClick={changerDeRole}>
          Changer de rôle
        </Button>
      </Stack>

      <Typography variant="h1" sx={{ fontSize: 28, mb: 2 }}>
        Tableau de bord des contacts
      </Typography>

      <Tabs value={onglet} onChange={(_, valeur: TypeContact) => setOnglet(valeur)} sx={{ mb: 2 }}>
        <Tab label={`Mécènes (${contactsParType("mecene").length})`} value="mecene" />
        <Tab label={`Établissements (${contactsParType("etablissement").length})`} value="etablissement" />
      </Tabs>

      <Stack spacing={2}>
        {contactsParType(onglet).map((contact) => (
          <Card key={contact.id} variant="outlined">
            <CardContent>
              <Stack
                direction="row"
                spacing={2}
                sx={{ justifyContent: "space-between", alignItems: "flex-start" }}
              >
                <Box>
                  <Typography variant="h6" component="h2">
                    {contact.nom}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {contact.secteurOuType} · {contact.ville}
                  </Typography>
                </Box>
                <Chip
                  label={LIBELLES_STATUT[contact.statut]}
                  color={COULEUR_STATUT[contact.statut]}
                  size="small"
                />
              </Stack>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {contact.coordonnees} (à vérifier)
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}
