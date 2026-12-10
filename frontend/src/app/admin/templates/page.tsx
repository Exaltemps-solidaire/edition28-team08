"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Button, Card, CardContent, Container, List, ListItemButton, ListItemText, Stack, TextField, Typography } from "@mui/material";
import { usePersona } from "../../../PersonaContext";
import { useTemplates } from "../../../TemplatesContext";
import { TEMPLATES_PAR_DEFAUT, type IdTemplate, type ModeleMail } from "../../../emailTemplates";

function EditeurTemplate({ modele, onSupprime }: { modele: ModeleMail; onSupprime: () => void }) {
  const { modifierTemplate, reinitialiserTemplate, supprimerTemplate } = useTemplates();
  const [libelleEdite, setLibelleEdite] = useState(modele.libelle);
  const [sujetEdite, setSujetEdite] = useState(modele.sujet);
  const [corpsEdite, setCorpsEdite] = useState(modele.corps);
  const estParDefaut = TEMPLATES_PAR_DEFAUT.some((t) => t.id === modele.id);

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={2}>
          <TextField
            label="Libellé"
            value={libelleEdite}
            onChange={(e) => setLibelleEdite(e.target.value)}
            size="small"
            fullWidth
          />
          <TextField
            label="Sujet"
            value={sujetEdite}
            onChange={(e) => setSujetEdite(e.target.value)}
            size="small"
            fullWidth
          />
          <TextField
            label="Corps"
            value={corpsEdite}
            onChange={(e) => setCorpsEdite(e.target.value)}
            multiline
            minRows={8}
            fullWidth
            helperText="Variables disponibles : {{nom}}, {{rappel}}, {{action}}, {{montant}}, {{signature}}, {{url}}"
          />
          <Stack direction="row" spacing={1}>
            <Button
              variant="contained"
              onClick={() => modifierTemplate(modele.id, { libelle: libelleEdite, sujet: sujetEdite, corps: corpsEdite })}
            >
              Enregistrer
            </Button>
            {estParDefaut && <Button onClick={() => reinitialiserTemplate(modele.id)}>Réinitialiser</Button>}
            {!estParDefaut && (
              <Button
                color="error"
                onClick={() => {
                  supprimerTemplate(modele.id);
                  onSupprime();
                }}
              >
                Supprimer
              </Button>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function AdminTemplates() {
  const router = useRouter();
  const { personaId, pret } = usePersona();
  const { templates, pret: templatesPrets, ajouterTemplate } = useTemplates();
  const [idSelectionne, setIdSelectionne] = useState<IdTemplate | null>(null);

  useEffect(() => {
    if (pret && !personaId) {
      router.replace("/");
    }
  }, [pret, personaId, router]);

  useEffect(() => {
    if (templatesPrets && !idSelectionne && templates.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIdSelectionne(templates[0].id);
    }
  }, [templatesPrets, idSelectionne, templates]);

  if (!pret || !personaId || !templatesPrets) {
    return null;
  }

  const modeleSelectionne = templates.find((t) => t.id === idSelectionne) ?? null;

  function creerTemplate() {
    const id = ajouterTemplate({ libelle: "Nouveau modèle", sujet: "", corps: "" });
    setIdSelectionne(id);
  }

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      <Button variant="text" onClick={() => router.push("/contacts")} sx={{ mb: 2 }}>
        ← Retour au tableau de bord
      </Button>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h1" sx={{ fontSize: 28 }}>
          Modèles de mail
        </Typography>
        <Button variant="outlined" onClick={creerTemplate}>
          + Nouveau modèle
        </Button>
      </Stack>
      <Stack direction="row" spacing={3}>
        <Box sx={{ minWidth: 220 }}>
          <List>
            {templates.map((t) => (
              <ListItemButton key={t.id} selected={t.id === idSelectionne} onClick={() => setIdSelectionne(t.id)}>
                <ListItemText primary={t.libelle || "(sans titre)"} />
              </ListItemButton>
            ))}
          </List>
        </Box>
        <Box sx={{ flexGrow: 1 }}>
          {modeleSelectionne && (
            <EditeurTemplate key={modeleSelectionne.id} modele={modeleSelectionne} onSupprime={() => setIdSelectionne(null)} />
          )}
        </Box>
      </Stack>
    </Container>
  );
}
