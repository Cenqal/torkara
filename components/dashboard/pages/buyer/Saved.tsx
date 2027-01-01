"use client";
import { dashHref } from "../../nav";
import { DashTitle, SubTabs } from "../../ui";
import { AccountList } from "../../account/Account";

export function Saved({ rest }: { rest: string[] }) {
  const f = rest[0] === "drops" ? "price_drop" : rest[0] === "sellers" ? "seller" : "part";
  const base = dashHref("buyer", "saved");
  const slug = f === "price_drop" ? "drops" : f === "seller" ? "sellers" : "";
  return (
    <>
      <DashTitle sub="Parts and stores you have saved.">Saved parts</DashTitle>
      <SubTabs active={slug ? `${base}/${slug}` : base} tabs={[[base, "Parts"], [`${base}/drops`, "Price drops"], [`${base}/sellers`, "Sellers"]]} />
      <AccountList key={f} role="buyer" resource="saved" fixedFilters={{ kind: f }} />
    </>
  );
}
