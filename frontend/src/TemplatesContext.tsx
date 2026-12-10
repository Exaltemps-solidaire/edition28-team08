"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { creerIdTemplate, TEMPLATES_PAR_DEFAUT, type IdTemplate, type ModeleMail } from "./emailTemplates";

const CLE_SURCHARGES = "phenix-templates";
const CLE_PERSONNALISES = "phenix-templates-personnalises";

type ModeleEditable = { libelle: string; sujet: string; corps: string };

type TemplatesContextValue = {
  templates: ModeleMail[];
  pret: boolean;
  modifierTemplate: (id: IdTemplate, modele: ModeleEditable) => void;
  reinitialiserTemplate: (id: IdTemplate) => void;
  ajouterTemplate: (modele: ModeleEditable) => IdTemplate;
  supprimerTemplate: (id: IdTemplate) => void;
};

const TemplatesContext = createContext<TemplatesContextValue | null>(null);

export function TemplatesProvider({ children }: { children: ReactNode }) {
  const [surcharges, setSurcharges] = useState<Partial<Record<IdTemplate, ModeleEditable>>>({});
  const [personnalises, setPersonnalises] = useState<ModeleMail[]>([]);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    // Lu après le montage : l'export statique n'a pas accès à localStorage au moment du build.
    const brutSurcharges = window.localStorage.getItem(CLE_SURCHARGES);
    const brutPersonnalises = window.localStorage.getItem(CLE_PERSONNALISES);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSurcharges(brutSurcharges ? JSON.parse(brutSurcharges) : {});
    setPersonnalises(brutPersonnalises ? JSON.parse(brutPersonnalises) : []);
    setPret(true);
  }, []);

  function persisterSurcharges(nouvelles: Partial<Record<IdTemplate, ModeleEditable>>) {
    setSurcharges(nouvelles);
    window.localStorage.setItem(CLE_SURCHARGES, JSON.stringify(nouvelles));
  }

  function persisterPersonnalises(nouveaux: ModeleMail[]) {
    setPersonnalises(nouveaux);
    window.localStorage.setItem(CLE_PERSONNALISES, JSON.stringify(nouveaux));
  }

  const templatesDefaut: ModeleMail[] = TEMPLATES_PAR_DEFAUT.map((modele) =>
    surcharges[modele.id] ? { ...modele, ...surcharges[modele.id] } : modele,
  );
  const templates: ModeleMail[] = [...templatesDefaut, ...personnalises];

  function modifierTemplate(id: IdTemplate, modele: ModeleEditable) {
    if (personnalises.some((t) => t.id === id)) {
      persisterPersonnalises(personnalises.map((t) => (t.id === id ? { ...t, ...modele } : t)));
      return;
    }
    persisterSurcharges({ ...surcharges, [id]: modele });
  }

  function reinitialiserTemplate(id: IdTemplate) {
    const reste = { ...surcharges };
    delete reste[id];
    persisterSurcharges(reste);
  }

  function ajouterTemplate(modele: ModeleEditable): IdTemplate {
    const id = creerIdTemplate();
    persisterPersonnalises([...personnalises, { id, ...modele }]);
    return id;
  }

  function supprimerTemplate(id: IdTemplate) {
    // Seuls les modèles créés de zéro se suppriment : les 3 modèles par défaut font partie
    // du socle applicatif (ils se réinitialisent, mais ne disparaissent jamais de la liste).
    persisterPersonnalises(personnalises.filter((t) => t.id !== id));
  }

  return (
    <TemplatesContext.Provider
      value={{ templates, pret, modifierTemplate, reinitialiserTemplate, ajouterTemplate, supprimerTemplate }}
    >
      {children}
    </TemplatesContext.Provider>
  );
}

export function useTemplates(): TemplatesContextValue {
  const contexte = useContext(TemplatesContext);
  if (!contexte) {
    throw new Error("useTemplates doit être utilisé sous TemplatesProvider");
  }
  return contexte;
}
