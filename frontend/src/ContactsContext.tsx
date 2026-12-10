"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  CONTACTS,
  creerContact,
  type Contact,
  type NouveauContact,
  type StatutContact,
} from "./contacts";
import type { ActionFinancee } from "./actionsFinancees";

const CLE_STOCKAGE = "phenix-contacts-etat";

type EtatPersiste = {
  contactsAjoutes: Contact[];
  actionsSupplementaires: Record<string, ActionFinancee[]>;
  statutsSurcharges: Record<string, StatutContact>;
  contactsSupprimes: string[];
};

const ETAT_INITIAL: EtatPersiste = {
  contactsAjoutes: [],
  actionsSupplementaires: {},
  statutsSurcharges: {},
  contactsSupprimes: [],
};

type ContactsContextValue = {
  contacts: Contact[];
  pret: boolean;
  trouverContact: (id: string) => Contact | undefined;
  ajouterContact: (nouveau: NouveauContact) => Contact;
  // Enregistre une action financée pour un contact et le fait passer au statut Partenaire :
  // financer une action est, par définition, le signe qu'il est devenu un partenaire actif.
  ajouterActionFinancee: (contactId: string, action: ActionFinancee) => void;
  supprimerContact: (contactId: string) => void;
};

const ContactsContext = createContext<ContactsContextValue | null>(null);

export function ContactsProvider({ children }: { children: ReactNode }) {
  const [etat, setEtat] = useState<EtatPersiste>(ETAT_INITIAL);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    // Lu après le montage : l'export statique n'a pas accès à localStorage au moment du build.
    const brut = window.localStorage.getItem(CLE_STOCKAGE);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEtat(brut ? (JSON.parse(brut) as EtatPersiste) : ETAT_INITIAL);
    setPret(true);
  }, []);

  function persister(nouvelEtat: EtatPersiste) {
    setEtat(nouvelEtat);
    window.localStorage.setItem(CLE_STOCKAGE, JSON.stringify(nouvelEtat));
  }

  const contacts: Contact[] = [...CONTACTS, ...etat.contactsAjoutes]
    .filter((c) => !etat.contactsSupprimes.includes(c.id))
    .map((c) => ({
      ...c,
      statut: etat.statutsSurcharges[c.id] ?? c.statut,
      actionsFinancees: [...c.actionsFinancees, ...(etat.actionsSupplementaires[c.id] ?? [])],
    }));

  function trouverContactLocal(id: string): Contact | undefined {
    return contacts.find((c) => c.id === id);
  }

  function ajouterContact(nouveau: NouveauContact): Contact {
    const contact = creerContact(nouveau);
    persister({ ...etat, contactsAjoutes: [...etat.contactsAjoutes, contact] });
    return contact;
  }

  function ajouterActionFinancee(contactId: string, action: ActionFinancee) {
    persister({
      ...etat,
      actionsSupplementaires: {
        ...etat.actionsSupplementaires,
        [contactId]: [...(etat.actionsSupplementaires[contactId] ?? []), action],
      },
      statutsSurcharges: { ...etat.statutsSurcharges, [contactId]: "partenaire" },
    });
  }

  function supprimerContact(contactId: string) {
    persister({ ...etat, contactsSupprimes: [...etat.contactsSupprimes, contactId] });
  }

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        pret,
        trouverContact: trouverContactLocal,
        ajouterContact,
        ajouterActionFinancee,
        supprimerContact,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
}

export function useContacts(): ContactsContextValue {
  const contexte = useContext(ContactsContext);
  if (!contexte) {
    throw new Error("useContacts doit être utilisé sous ContactsProvider");
  }
  return contexte;
}
