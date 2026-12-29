"use client";
import Link from "next/link";
import { Card, DashTitle, DataTable, Field, PendingButton, StatGrid, Stat } from "../ui";
import { ROLE_LABEL, type DashRole } from "../nav";
import { FilterTabs } from "./FilterTabs";
import { LinkButton } from "@/components/ui/primitives";

/** Offers: buyer "My offers", merchant "Offers" and distributor "Quotes and offers". */
export function OffersPage({ role }: { role: DashRole }) {
  if (role === "buyer") {
    return (
      <>
        <DashTitle sub={ROLE_LABEL.buyer} actions={<Link href="/offers" className="btn bl sm">Browse negotiable parts</Link>}>My offers</DashTitle>
        <div className="mb-6"><StatGrid><Stat label="Open offers" value="0" /><Stat label="Accepted" value="0" /><Stat label="Closed" value="0" /><Stat label="Saved so far" value="₦0" /></StatGrid></div>
        <FilterTabs label="Filter offers" tabs={[["all", "All"], ["open", "Open"], ["accepted", "Accepted"], ["closed", "Closed"]]}>
          {() => (
            <Card>
              <DataTable columns={["Part", "Seller", "Listed", "Your offer", "Status", "Action"]} min={640} empty={{ icon: "tag", title: "No offers here", text: "Make an offer on a negotiable part and it will show up here.", cta: <LinkButton href="/offers">Browse negotiable parts</LinkButton> }} />
            </Card>
          )}
        </FilterTabs>
      </>
    );
  }
  const q = role === "distributor";
  return (
    <>
      <DashTitle sub={ROLE_LABEL[role]} actions={<a href="#ar" className="btn bl sm">Offer settings</a>}>{q ? "Quotes and offers" : "Offers"}</DashTitle>
      <FilterTabs label="Filter offers" tabs={[["all", "All"], ["new", "New"], ["countered", q ? "Quoted" : "Countered"], ["accepted", "Accepted"], ["closed", "Closed"]]}>
        {() => (
          <div className="mb-5">
            <Card><DataTable columns={["Product", "From", "Listed", "Offer", "Status", "Action"]} min={640} empty={{ icon: "tag", title: "No offers here", text: "Offers on your parts appear here." }} /></Card>
          </div>
        )}
      </FilterTabs>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Card title={q ? "Send a quote" : "Counter offer"}>
          <p className="text-sm text-muted">Nothing is waiting for you. New offers show up here.</p>
        </Card>
        <div id="ar">
          <Card title="Auto-reply rules">
            <p className="text-sm text-muted">Applied to new offers on your parts.</p>
            <Field label="Auto-accept offers at or above (NGN)" type="number" placeholder="No limit" />
            <Field label="Auto-decline offers below (NGN)" type="number" placeholder="No limit" />
            <PendingButton className="mt-4">Save rules</PendingButton>
          </Card>
        </div>
      </div>
    </>
  );
}
