"use client";

import {
  AppBar,
  CssBaseline,
  FormControl,
  MenuItem,
  Select,
  ThemeProvider,
  Toolbar,
  type SelectChangeEvent,
} from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Image from "next/image";
import theme from "../theme";
import { PersonaProvider, usePersona } from "../PersonaContext";
import { ContactsProvider } from "../ContactsContext";
import { PERSONAS } from "../personas";

// Composant client : un thème MUI contient des fonctions (breakpoints.up, ...), qui ne
// peuvent pas traverser la frontière serveur/client depuis un layout.tsx resté serveur.
export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <PersonaProvider>
          <ContactsProvider>
            <BarreNavigation />
            {children}
          </ContactsProvider>
        </PersonaProvider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}

function BarreNavigation() {
  const { personaId, pret, choisir } = usePersona();

  function surChangementDePersona(evenement: SelectChangeEvent) {
    choisir(evenement.target.value);
  }

  return (
    <AppBar
      position="static"
      color="default"
      elevation={0}
      sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #eee" }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Image src="/logo.png" alt="Phénix, déploie tes ailes !" width={40} height={34} priority />
        {pret && personaId && (
          <FormControl size="small" sx={{ minWidth: 220 }}>
            <Select
              value={personaId}
              onChange={surChangementDePersona}
              inputProps={{ "aria-label": "Profil utilisé" }}
            >
              {PERSONAS.map((p) => (
                <MenuItem key={p.id} value={p.id}>
                  {p.nom} — {p.role}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </Toolbar>
    </AppBar>
  );
}
