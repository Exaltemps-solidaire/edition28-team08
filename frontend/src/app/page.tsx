"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Container, List, ListItem, Stack, Typography, Button } from "@mui/material";
import { PERSONAS } from "../personas";
import { usePersona } from "../PersonaContext";

export default function Home() {
  const router = useRouter();
  const { personaId, pret, choisir } = usePersona();

  useEffect(() => {
    if (pret && personaId) {
      router.replace("/contacts");
    }
  }, [pret, personaId, router]);

  function choisirEtContinuer(id: string) {
    choisir(id);
    router.push("/contacts");
  }

  if (!pret || personaId) {
    return null;
  }

  return (
    <Container component="main" maxWidth="sm" sx={{ py: 6 }}>
      <EcranQuiEtesVous onChoisir={choisirEtContinuer} />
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
