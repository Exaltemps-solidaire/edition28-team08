"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Container, Typography } from "@mui/material";
import { useContacts } from "../../../ContactsContext";
import FicheContact from "./FicheContact";

// Pas de generateStaticParams : les contacts ajoutés à l'exécution n'existent pas au
// moment du build. L'id se lit dans l'URL une fois montée, côté client uniquement.
export default function Page() {
  const router = useRouter();
  const { contacts, pret } = useContacts();
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setId(new URLSearchParams(window.location.search).get("id"));
  }, []);

  if (id === null || !pret) {
    return null;
  }

  const contact = contacts.find((c) => c.id === id);
  if (!contact) {
    return (
      <Container component="main" maxWidth="sm" sx={{ py: 4 }}>
        <Typography>Contact introuvable.</Typography>
      </Container>
    );
  }

  return <FicheContact contact={contact} onRetour={() => router.push("/contacts")} />;
}
