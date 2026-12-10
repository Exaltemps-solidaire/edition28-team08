"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Container, List, ListItem, Stack, Typography } from "@mui/material";
import { PERSONAS } from "../personas";

const CLE_STOCKAGE = "phenix-persona";

export default function Home() {
  const router = useRouter();
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    // Lu après le montage : l'export statique n'a pas accès à localStorage au moment du build.
    const id = window.localStorage.getItem(CLE_STOCKAGE);
    if (id) {
      router.replace("/contacts");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChargement(false);
  }, [router]);

  function choisir(id: string) {
    window.localStorage.setItem(CLE_STOCKAGE, id);
    router.push("/contacts");
  }

  if (chargement) {
    return null;
  }

  return (
    <Container component="main" maxWidth="sm" sx={{ py: 6 }}>
      <EcranQuiEtesVous onChoisir={choisir} />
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
