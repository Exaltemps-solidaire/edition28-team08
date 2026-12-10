"use client";

import { useEffect, useState } from "react";
import { Button, Container, List, ListItem, Stack, Typography } from "@mui/material";
import { PERSONAS, trouverPersona, type Persona } from "../personas";

const CLE_STOCKAGE = "phenix-persona";

export default function Home() {
  const [personaId, setPersonaId] = useState<string | null>(null);

  useEffect(() => {
    // Lu après le montage : l'export statique n'a pas accès à localStorage au moment du build.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPersonaId(window.localStorage.getItem(CLE_STOCKAGE));
  }, []);

  function choisir(id: string) {
    window.localStorage.setItem(CLE_STOCKAGE, id);
    setPersonaId(id);
  }

  function changer() {
    window.localStorage.removeItem(CLE_STOCKAGE);
    setPersonaId(null);
  }

  const persona = personaId ? trouverPersona(personaId) : undefined;

  return (
    <Container component="main" maxWidth="sm" sx={{ py: 6 }}>
      {persona ? (
        <EcranAccueilli persona={persona} onChanger={changer} />
      ) : (
        <EcranQuiEtesVous onChoisir={choisir} />
      )}
    </Container>
  );
}

function EcranQuiEtesVous({ onChoisir }: { onChoisir: (id: string) => void }) {
  return (
    <Stack spacing={2}>
      <Typography variant="h1" sx={{ fontSize: 28 }}>
        Qui êtes-vous ?
      </Typography>
      <Typography>Choisissez un rôle pour utiliser Phénix avec ses droits.</Typography>
      <List disablePadding>
        {PERSONAS.map((p) => (
          <ListItem key={p.id} disableGutters sx={{ pb: 1 }}>
            <Button variant="contained" fullWidth onClick={() => onChoisir(p.id)}>
              {p.nom} — {p.role}
            </Button>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}

function EcranAccueilli({
  persona,
  onChanger,
}: {
  persona: Persona;
  onChanger: () => void;
}) {
  return (
    <Stack spacing={2}>
      <Typography>
        Connecté·e en tant que <strong>{persona.nom}</strong> ({persona.role})
      </Typography>
      <Button variant="outlined" onClick={onChanger} sx={{ alignSelf: "flex-start" }}>
        Changer de rôle
      </Button>
    </Stack>
  );
}
