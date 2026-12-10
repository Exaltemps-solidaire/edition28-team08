import { notFound } from "next/navigation";
import { CONTACTS, trouverContact } from "../../../contacts";
import FicheContact from "./FicheContact";

export function generateStaticParams() {
  return CONTACTS.map((c) => ({ id: c.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contact = trouverContact(id);
  if (!contact) {
    notFound();
  }
  return <FicheContact contact={contact} />;
}
