"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { AppBar, CssBaseline, ThemeProvider, Toolbar } from "@mui/material";
import Image from "next/image";
import theme from "../theme";

// Composant client : un thème MUI contient des fonctions (breakpoints.up, ...), qui ne
// peuvent pas traverser la frontière serveur/client depuis un layout.tsx resté serveur.
export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppBar
          position="static"
          color="default"
          elevation={0}
          sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #eee" }}
        >
          <Toolbar>
            <Image src="/logo.png" alt="Phénix, déploie tes ailes !" width={40} height={34} priority />
          </Toolbar>
        </AppBar>
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
