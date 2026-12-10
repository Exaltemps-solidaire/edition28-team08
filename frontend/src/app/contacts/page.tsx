"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Container,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { usePersona } from "../../PersonaContext";
import { LIBELLES_STATUT, contactsParType, type StatutContact, type TypeContact } from "../../contacts";

const COULEUR_STATUT: Record<StatutContact, "default" | "warning" | "success"> = {
  a_contacter: "default",
  en_cours: "warning",
  partenaire: "success",
};

export default function Contacts() {
  const router = useRouter();
  const { personaId, pret } = usePersona();
  const [onglet, setOnglet] = useState<TypeContact>("mecene");

  useEffect(() => {
    if (pret && !personaId) {
      router.replace("/");
    }
  }, [pret, personaId, router]);

  if (!pret || !personaId) {
    return null;
  }

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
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
            <CardActionArea onClick={() => router.push(`/contacts/${contact.id}`)}>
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
            </CardActionArea>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}
