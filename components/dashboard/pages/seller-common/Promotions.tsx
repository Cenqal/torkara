"use client";
import { useState } from "react";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";
import { AccountList, tile, useAccountSummary } from "../../account/Account";
import { AdminForm, type FormField } from "../../admin/kit";
import { accountService } from "@/lib/account/services";
import { useAccountList } from "@/lib/account/hooks";

const TYPES = [["discount", "Product discount"], ["store_wide", "Store-wide promotion"], ["flash_sale", "Flash sale"]] as const;

export function SellerPromotions() {
  const sum = useAccountSummary().data;
  const [n, setN] = useState(0);
  const [t, setT] = useState<string>("discount");
  const flash = t === "flash_sale";
  const products = useAccountList("products", { filters: { sellingMode: "fixed", status: "live" }, page: 1, pageSize: 100 });
  const opts = (products.data?.items ?? []).map((p) => [p.reference, p.title] as const);
  const fields: FormField[] = [
    { name: "kind", label: "Type", type: "select", required: true, options: TYPES.map(([v, l]) => [v, l] as const) },
    ...(t === "discount" || flash ? [{ name: "product", label: "Product", type: "select", required: true, options: opts } as FormField] : []),
    ...(flash ? [{ name: "days", label: "Days in Flash Sales (1 to 7)", type: "number", required: true, min: 1, max: 7 } as FormField, { name: "value", label: "Discount (%)", type: "number", required: true, min: 1, max: 50 } as FormField]
      : [{ name: "valueType", label: "Discount type", type: "select", required: true, options: [["percent", "Percentage off"], ["fixed", "Fixed amount off"]] } as FormField,
         { name: "value", label: "Value", type: "number", required: true, min: 1, check: (v, a) => (a.valueType === "percent" && Number(v) > 50 ? "A discount cannot be more than 50% off." : "") } as FormField,
         { name: "startsAt", label: "Starts", type: "date", required: true } as FormField,
         { name: "endsAt", label: "Ends", type: "date", required: true, check: (v, a) => (a.startsAt && v < a.startsAt ? "Must not be before the start date." : "") } as FormField]),
  ];
  return (
    <>
      <DashTitle sub="Discounts, store-wide offers and flash sales for your products.">Promotions</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="Active" value={tile(sum, "promosActive")} /><Stat label="Scheduled" value={tile(sum, "promosScheduled")} /><Stat label="Awaiting approval" value={tile(sum, "promosAwaiting")} /><Stat label="Completed" value={tile(sum, "promosCompleted")} /></StatGrid></div>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0"><AccountList key={n} role="merchant" resource="seller-promotions" /></div>
        <Card title="Create a promotion">
          <div onChange={(e) => { const el = e.target as unknown as HTMLSelectElement; if (el.id === "af-kind") setT(el.value); }}>
            <AdminForm key={t} fields={fields} initial={{ kind: t }} grid="sm:grid-cols-2" submitLabel={flash ? "Add to Flash Sales" : "Create promotion"} resetOnSuccess
              onSubmit={async (v) => { await accountService("seller-promotions").create({ ...v, value: Number(v.value), days: v.days ? Number(v.days) : undefined }); setN((x) => x + 1); return { message: "Sent. Discounts above 30% wait for Admin approval." }; }} />
          </div>
          <p className="mt-2 text-xs text-muted">{flash ? "Each product keeps its own time in Flash Sales, up to seven days. Negotiation products can’t take part." : "You fund the discount, so your settlement is reduced by it."} Discounts up to 30% start without approval. Above 30% and up to 50% need Admin approval first. More than 50% is not allowed. Only one promotion applies to a product at a time.</p>
        </Card>
      </div>
    </>
  );
}
