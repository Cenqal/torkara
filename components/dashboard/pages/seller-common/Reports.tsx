"use client";
import { useState } from "react";
import { formatMoney } from "@/lib/format";
import { Card, DashTitle, DataTable, PendingButton, Stat, StatGrid } from "../../ui";

function Bars({ title, text, tone }: { title: string; text: string; tone: "brand" | "spark" }) {
  return (
    <Card>
      <h2 className="font-display font-bold">{title}</h2>
      <p className="mt-2 text-sm text-muted">{text}</p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-tint"><div className={`h-full ${tone === "brand" ? "bg-brand" : "bg-spark"}`} style={{ width: "0%" }} /></div>
    </Card>
  );
}

export function SellerReports({ role }: { role: string }) {
  const [days, setDays] = useState(30);
  return (
    <div data-role={role}>
      <DashTitle sub={role === "distributor" ? "Distributor · gold tick" : "Merchant · blue tick"} actions={<PendingButton tone="outline" small>Download CSV</PendingButton>}>Reports</DashTitle>
      <div className="hrow mb-4 flex gap-2" role="group" aria-label="Period">
        {[7, 30, 90].map((d) => (
          <button key={d} type="button" aria-pressed={d === days} onClick={() => setDays(d)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${d === days ? "bg-brand text-white" : "border border-line bg-panel"}`}>Last {d} days</button>
        ))}
      </div>
      <div className="mb-6"><StatGrid><Stat label="Orders" value="0" /><Stat label="Sales" value={formatMoney(0)} /><Stat label="Product VAT collected" value={formatMoney(0)} /><Stat label="Returns" value="0" /></StatGrid></div>
      <Card className="mb-5">
        <h2 className="font-display font-bold">Your VAT</h2>
        <p className="text-sm text-muted">Your store is not VAT-registered, so no VAT is added to your parts. Turn on VAT-Registered Business in Settings if you are required to charge it.</p>
        <DataTable columns={["Item", "Amount"]} rows={[["Product VAT collected from buyers (released to you, you remit it)", formatMoney(0)], ["VAT on Tòrkárà’s commission (deducted from your payouts)", formatMoney(0)], ["VAT on advertising (paid from your wallet)", formatMoney(0)]]} render={(r, i) => <tr key={i}><td>{r[0]}</td><td>{r[1]}</td></tr>} empty={{ title: "" }} min={420} />
        <p className="mt-3 text-xs text-muted">Period: last {days} days. VAT on Tòrkárà’s services is a government tax charged on top of the commission and ad fees, not a Tòrkárà fee. Keep these records for your own VAT returns.</p>
      </Card>
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <Bars title="Top products" text="No sales in this period." tone="brand" />
        <Bars title="What buyers search for" text="Terms typed into search across Tòrkárà appear here. Stock the parts people look for." tone="spark" />
      </div>
    </div>
  );
}
