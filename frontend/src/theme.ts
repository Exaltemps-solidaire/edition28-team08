import { createTheme } from "@mui/material/styles";

// Charte de Phénix (passation/contexte/charte.md) : jaune/orange sont des couleurs
// de décor, jamais de texte sur blanc (contraste insuffisant, WCAG AA non tenu).
// L'encre sert de couleur d'action (boutons) pour garder un contraste correct.
const JAUNE = "#F5C200";
const ORANGE = "#F0922A";
const ROUGE_ORANGE = "#E2652A";
const ENCRE = "#2B211C";
const FOND_SOMBRE = "#111111";

export const couleursPhenix = { JAUNE, ORANGE, ROUGE_ORANGE, ENCRE, FOND_SOMBRE };

const theme = createTheme({
  palette: {
    primary: { main: ENCRE, contrastText: "#FFFFFF" },
    secondary: { main: ROUGE_ORANGE, contrastText: "#FFFFFF" },
    background: { default: "#FFFFFF", paper: "#FFFFFF" },
    text: { primary: ENCRE },
  },
  typography: {
    fontFamily: '"Atkinson Hyperlegible", Arial, sans-serif',
    fontSize: 16,
    h1: { fontWeight: 700, color: ROUGE_ORANGE },
    h2: { fontWeight: 700, color: ROUGE_ORANGE },
  },
  shape: { borderRadius: 8 },
});

export default theme;
