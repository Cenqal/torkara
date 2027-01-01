"use client";
import { useState } from "react";
import { Card, DashTitle, Stat, StatGrid } from "../../ui";
import { useLoader } from "@/lib/admin/hooks";
import { reportService } from "@/lib/account/services";
import { apiDownload } from "@/lib/admin/api";
import { ErrorBlock, Skeleton, errorText, money } from "../../admin/kit";

export function SellerReports({ role }: { role: string }) {
  const [days, setDays] = useState(30);
  const [dl, setDl] = useState("");
  const r = useLoader((s) => reportService.get(days, s), [days]);
  const d = r.data;
  const download = async () => {
    setDl("");
    try {
      const { blob, filename } = await apiDownload("/me/reports/export", { query: { days } });
      const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = filename || "report.csv"; a.click(); URL.revokeObjectURL(url);
    } catch (e) { setDl(errorText(e, "The report was not downloaded.")); }
  };
  const bar = (n: number, max: number, c: string) => <div className="mt-1 h-2 overflow-hidden rounded-full bg-tint"><div className={`h-full ${c}`} style={{ width: `${max ? Math.round((n / max) * 100) : 0}%` }} /></div>;
  return (
    <div data-role={role}>
      <DashTitle sub={role === "distributor" ? "Distributor · gold tick" : "Merchant · blue tick"} actions={<button type="button" className="btn bl sm" onClick={() => void download()}>Download CSV</button>}>Reports</DashTitle>
      {dl && <p className="ferr mb-3" role="alert">{dl}</p>}
      <div className="hrow mb-4 flex gap-2" role="group" aria-label="Period">
        {[7, 30, 90].map((x) => <button key={x} type="button" aria-pressed={x === days} onClick={() => setDays(x)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold ${x === days ? "bg-brand text-white" : "border border-line bg-panel"}`}>Last {x} days</button>)}
      </div>
      {r.state === "loading" ? <Skeleton rows={4} /> : r.state === "error" ? <ErrorBlock text={errorText(r.error)} onRetry={r.reload} /> : (
        <>
          {r.state === "unconnected" && <p className="mb-4 text-sm text-muted">Reports are not available yet.</p>}
          <div className="mb-6"><StatGrid><Stat label="Orders" value={d ? String(d.orders) : "—"} /><Stat label="Sales" value={d ? money(d.sales) : "—"} /><Stat label="Product VAT collected" value={d ? money(d.productVatCollected) : "—"} /><Stat label="Returns" value={d ? String(d.returns) : "—"} /></StatGrid></div>
          <Card className="mb-5">
            <h2 className="font-display font-bold">Your VAT</h2>
            <table className="dt mt-2 w-full text-sm"><tbody>
              <tr><td>Product VAT collected from buyers (released to you, you remit it)</td><td>{d ? money(d.vat.productVatCollected) : "—"}</td></tr>
              <tr><td>VAT on Tòrkárà’s commission (deducted from your payouts)</td><td>{d ? money(d.vat.vatOnCommission) : "—"}</td></tr>
              <tr><td>VAT on advertising (paid from your wallet)</td><td>{d ? money(d.vat.vatOnAds) : "—"}</td></tr>
            </tbody></table>
            <p className="mt-3 text-xs text-muted">Period: last {days} days. VAT on Tòrkárà’s services is a government tax charged on top of the commission and ad fees, not a Tòrkárà fee. Keep these records for your own VAT returns.</p>
          </Card>
          <div className="grid items-start gap-5 lg:grid-cols-2">
            <Card><h2 className="font-display font-bold">Top products</h2>
              {d && d.topProducts.length ? d.topProducts.map((p) => <div key={p.title} className="mt-3 text-sm"><div className="flex justify-between gap-3"><span className="min-w-0 truncate">{p.title}</span><b>{p.units} sold · {money(p.amount)}</b></div>{bar(p.units, d.topProducts[0]!.units, "bg-brand")}</div>) : <p className="mt-2 text-sm text-muted">{d ? "No sales in this period." : "—"}</p>}
            </Card>
            <Card><h2 className="font-display font-bold">What buyers search for</h2>
              {d && d.searches.length ? d.searches.map((p) => <div key={p.term} className="mt-3 text-sm"><div className="flex justify-between gap-3"><span className="min-w-0 truncate">{p.term}</span><b>{p.count}</b></div>{bar(p.count, d.searches[0]!.count, "bg-spark")}</div>) : <p className="mt-2 text-sm text-muted">{d ? "Nothing yet." : "—"}</p>}
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
