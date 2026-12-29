import { notFound } from "next/navigation";

/** Promotion landing pages load from the promotions service. None exist yet, so every address resolves to not-found. */
export default async function PromoPage({ params }: { params: Promise<{ id: string }> }) {
  await params;
  notFound();
}
