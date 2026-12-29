import { notFound } from "next/navigation";
import { DashShell } from "@/components/dashboard/DashShell";
import { NAV, isRole } from "@/components/dashboard/nav";
import { Placeholder } from "@/components/dashboard/pages/Placeholder";
import { buyerPages } from "@/components/dashboard/pages/buyer";
import { merchantPages } from "@/components/dashboard/pages/merchant";
import { distributorPages } from "@/components/dashboard/pages/distributor";
import { adminPages } from "@/components/dashboard/pages/admin";
import type { Registries } from "@/components/dashboard/registry";

export const metadata = { title: "Dashboard | Tòrkárà" };

const REGISTRY: Registries = { buyer: buyerPages, merchant: merchantPages, distributor: distributorPages, admin: adminPages };

export default async function DashboardPage({ params }: { params: Promise<{ role: string; tab?: string[] }> }) {
  const { role, tab = [] } = await params;
  if (!isRole(role)) notFound();
  const [section = "", ...rest] = tab.map(decodeURIComponent);
  const item = NAV[role].find((n) => n.slug === section);
  const hidden = role === "admin" && section === "coupons"; // reachable from Promotions, not in the sidebar
  if (!item && !hidden) notFound();
  const Page = REGISTRY[role][section];
  return <DashShell role={role}>{Page ? <Page rest={rest} /> : <Placeholder title={item?.label ?? section} />}</DashShell>;
}
