import { notFound } from "next/navigation";

/** Buyer profiles load from the accounts service. With no accounts connected, every profile resolves to the not-found page. */
export default async function PersonPage({ params }: { params: Promise<{ username: string }> }) {
  await params;
  notFound();
}
