"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { trouverPersona, type Persona } from "./personas";

const CLE_STOCKAGE = "phenix-persona";

type PersonaContextValue = {
  personaId: string | null;
  persona: Persona | undefined;
  // true une fois la lecture initiale de localStorage effectuée (évite un flash avant montage).
  pret: boolean;
  choisir: (id: string) => void;
};

const PersonaContext = createContext<PersonaContextValue | null>(null);

export function PersonaProvider({ children }: { children: ReactNode }) {
  const [personaId, setPersonaId] = useState<string | null>(null);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    // Lu après le montage : l'export statique n'a pas accès à localStorage au moment du build.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPersonaId(window.localStorage.getItem(CLE_STOCKAGE));
    setPret(true);
  }, []);

  function choisir(id: string) {
    window.localStorage.setItem(CLE_STOCKAGE, id);
    setPersonaId(id);
  }

  const persona = personaId ? trouverPersona(personaId) : undefined;

  return (
    <PersonaContext.Provider value={{ personaId, persona, pret, choisir }}>
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona(): PersonaContextValue {
  const contexte = useContext(PersonaContext);
  if (!contexte) {
    throw new Error("usePersona doit être utilisé sous PersonaProvider");
  }
  return contexte;
}
