"use client";
import { useState } from "react";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";
import { AccountDetail, AccountList, tile, useAccountSummary } from "../../account/Account";
import { ProductForm } from "../../shared/ProductForm";
import { uploadService } from "@/lib/account/services";
import { errorText } from "../../admin/kit";

export function DistributorCatalogue({ rest = [] }: { rest?: string[] }) {
  const sum = useAccountSummary().data;
  const [adding, setAdding] = useState(false);
  const [n, setN] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  if (rest[0]) return <AccountDetail role="distributor" resource="products" reference={decodeURIComponent(rest[0])} />;
  const csv = async (f?: File) => {
    if (!f) return;
    if (!/\.csv$/i.test(f.name) || f.size > 2 * 1024 * 1024) { setMsg({ ok: false, text: "Choose a CSV file up to 2 MB." }); return; }
    setBusy(true); setMsg(null);
    try { await uploadService.upload(f, "pricelist"); setMsg({ ok: true, text: "Price list received. The server is checking it." }); setN((x) => x + 1); }
    catch (e) { setMsg({ ok: false, text: errorText(e, "The price list was not uploaded.") }); }
    setBusy(false);
  };
  return (
    <>
      <DashTitle sub="Distributor · gold tick" actions={<button type="button" className="btn bs sm" onClick={() => setAdding(!adding)}>{adding ? "Close" : "Add product"}</button>}>Catalogue</DashTitle>
      <div className="mb-6"><StatGrid><Stat label="SKUs" value={tile(sum, "productsAll")} /><Stat label="Live" value={tile(sum, "productsLive")} /><Stat label="Low stock" value={tile(sum, "productsLow")} /><Stat label="Out of stock" value={tile(sum, "productsOut")} /></StatGrid></div>
      {adding && <Card className="mb-5" title="Add to catalogue"><ProductForm role="distributor" onSaved={() => { setAdding(false); setN((x) => x + 1); }} /></Card>}
      <div className="grid items-start gap-5 lg:grid-cols-[1.8fr_1fr]">
        <div className="min-w-0"><AccountList key={n} role="distributor" resource="products" /></div>
        <Card title="Upload a price list">
          <label className="mt-3 block rounded-xl border-2 border-dashed border-brand p-6 text-center text-sm font-bold">Choose a CSV file
            <span className="block font-normal text-muted">Columns: SKU, name, MOQ, unit price, weight (kg), length, width, height (cm). Rows without measurements are skipped.</span>
            <input type="file" accept=".csv,text/csv" disabled={busy} className="mt-3 text-xs" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; void csv(f); }} />
          </label>
          {busy && <p className="mt-2 text-sm text-muted">Uploading…</p>}
          {msg && <p className={msg.ok ? "mt-2 text-sm font-bold text-brand" : "ferr"} role={msg.ok ? "status" : "alert"}>{msg.text}</p>}
        </Card>
      </div>
    </>
  );
}
