"use client";

import { useEffect, useState } from "react";
import { PERSONAS, trouverPersona, type Persona } from "../personas";
import styles from "./page.module.css";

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
    <div className={styles.page}>
      <main className={styles.main}>
        {persona ? (
          <EcranAccueilli persona={persona} onChanger={changer} />
        ) : (
          <EcranQuiEtesVous onChoisir={choisir} />
        )}
      </main>
    </div>
  );
}

function EcranQuiEtesVous({ onChoisir }: { onChoisir: (id: string) => void }) {
  return (
    <section>
      <h1>Qui êtes-vous ?</h1>
      <p>Choisissez un rôle pour utiliser Phénix avec ses droits.</p>
      <ul>
        {PERSONAS.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => onChoisir(p.id)}>
              {p.nom} — {p.role}
            </button>
          </li>
        ))}
      </ul>
    </section>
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
    <section>
      <p>
        Connecté·e en tant que <strong>{persona.nom}</strong> ({persona.role})
      </p>
      <button type="button" onClick={onChanger}>
        Changer de rôle
      </button>
    </section>
  );
}
