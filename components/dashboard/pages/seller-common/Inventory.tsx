"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { dashHref } from "../../nav";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";
import { AccountDetail, AccountList, tile, useAccountSummary } from "../../account/Account";
import { ProductForm } from "../../shared/ProductForm";

export function MerchantInventory({ rest }: { rest: string[] }) {
  const sum = useAccountSummary().data;
  const router = useRouter();
  if (rest[0] === "new") {
    return (
      <>
        <DashTitle sub="Merchant · blue tick">Add a product</DashTitle>
        <Card title="Product details"><ProductForm role="merchant" onSaved={() => router.push(dashHref("merchant", "inventory"))} /></Card>
      </>
    );
  }
  if (rest[0]) return <AccountDetail role="merchant" resource="products" reference={decodeURIComponent(rest[0])} />;
  return (
    <>
      <DashTitle sub="Merchant · blue tick" actions={<Link className="btn bs sm" href={dashHref("merchant", "inventory/new")}>Add product</Link>}>Inventory</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Products" value={tile(sum, "productsAll")} /><Stat label="Low stock" value={tile(sum, "productsLow")} /><Stat label="Out of stock" value={tile(sum, "productsOut")} /><Stat label="Live" value={tile(sum, "productsLive")} /></StatGrid></div>
      <AccountList role="merchant" resource="products" initialTab="live" />
    </>
  );
}
