"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { dashHref } from "../../nav";
import { useRouter } from "next/navigation";
import { DashTitle, EmptyBlock } from "../../ui";
import { AccountDetail, AccountList, tile, useAccountSummary } from "../../account/Account";
import { ErrorBlock, Skeleton, errorText, money } from "../../admin/kit";
import { useAccountList } from "@/lib/account/hooks";
import { accountService, uploadService } from "@/lib/account/services";

const CATEGORIES = [
  ["inr", "Item not received", "truck", "The order shows delivered, or is long overdue, but the part never arrived."],
  ["wrong", "Wrong item delivered", "package", "You received a different part from the one you ordered."],
  ["fake", "Counterfeit or suspected counterfeit part", "flag", "The part, packaging or markings look fake or falsely branded."],
  ["dmg", "Defective or damaged part", "settings", "The part arrived broken, cracked, or does not work as it should."],
  ["desc", "Part does not match its description", "search", "The part differs from the listing photos, condition or details."],
  ["fit", "Fitment or compatibility problem", "car", "The part was listed as compatible with your vehicle but does not fit."],
  ["oth", "Other order-related problems", "chat", "Anything else about an order that is not covered above."],
] as const;
const STEPS = ["Order", "Shipment", "Problem", "Details", "Evidence", "Review"];
const FILTERS = [["all", "All disputes"], ["open", "Open"], ["wait", "Awaiting response"], ["rev", "Under review"], ["res", "Resolved"], ["clo", "Closed"]] as const;
const TILES = [["Open Disputes", "flag"], ["Awaiting Response", "clock"], ["Under Review", "scale"], ["Resolved Disputes", "check"], ["Closed Disputes", "package"]] as const;

const TILE_KEYS = ["disputesOpen", "disputesAwaiting", "disputesUnderReview", "disputesResolved", "disputesClosed"] as const;
function CaseList() {
  const sum = useAccountSummary().data;
  return (
    <>
      <DashTitle sub="Report an order problem and follow your disputes in one place." actions={<Link href={dashHref("buyer", "resolution/report")} className="btn bs"><Icon name="plus" size={18} /> Report an order problem</Link>}>Disputes</DashTitle>
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {TILES.map(([l, ic], k) => (
          <div key={l} className="flex items-center gap-3 rounded-2xl border border-line bg-panel p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tint text-brand"><Icon name={ic} size={20} /></span>
            <span><span className="block text-xs text-muted">{l}</span><b className="font-display text-2xl font-extrabold">{tile(sum, TILE_KEYS[k]!)}</b></span>
          </div>
        ))}
      </div>
      <p className="mb-4 flex items-start gap-2 rounded-xl bg-tint p-3 text-sm">
        <span className="text-brand"><Icon name="shield" size={18} /></span>
        <span>Report a problem within 5 days of delivery. While a dispute is open, your payment stays protected by Tòrkárà Shield. <Link className="font-extrabold text-brand" href="/resolution">How Disputes works</Link></span>
      </p>
      <AccountList role="buyer" resource="disputes" />
    </>
  );
}

function Option({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition ${on ? "border-brand bg-tint" : "border-line bg-panel hover:border-brand"}`}>
      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${on ? "border-brand bg-brand text-white" : "border-line"}`}>{on && <Icon name="check" size={12} />}</span>
      <span className="min-w-0 flex-1">{children}</span>
    </button>
  );
}

function ReportWizard() {
  const [i, setI] = useState(0);
  const [cat, setCat] = useState("");
  const [text, setText] = useState("");
  const [files, setFiles] = useState<{ reference: string; name: string }[]>([]);
  const [order, setOrder] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const router = useRouter();
  useEffect(() => { const o = new URLSearchParams(window.location.search).get("order"); if (o) setOrder(o); }, []);
  const orders = useAccountList("orders", { filters: { side: "buying", reportable: "true" }, page: 1, pageSize: 50 });
  const picked = orders.data?.items.find((o) => o.reference === order);
  const last = i === 5;
  const addFiles = async (list: FileList | null) => {
    setErr("");
    for (const f of Array.from(list ?? [])) {
      if (files.length >= 5) break;
      if (!["image/jpeg", "image/png", "image/webp", "application/pdf"].includes(f.type)) { setErr("Use JPG, PNG, WebP or PDF."); continue; }
      if (f.size > 8 * 1024 * 1024) { setErr("A file is over 8 MB."); continue; }
      setBusy(true);
      try { const r = await uploadService.upload(f, "evidence"); setFiles((p) => [...p, { reference: r.reference, name: r.name }].slice(0, 5)); }
      catch (e) { setErr(errorText(e, "The file was not uploaded.")); }
      setBusy(false);
    }
  };
  const go = () => {
    setErr("");
    if (i === 0 && !order) return setErr("Choose the order with the problem.");
    if (i === 2 && !cat) return setErr("Choose what went wrong.");
    if (i === 3 && text.trim().length < 20) return setErr("Write at least 20 characters.");
    if (i === 4 && files.length === 0) return setErr("Add at least one photo.");
    setI(Math.min(5, i + 1));
  };
  const submit = async () => {
    setBusy(true); setErr("");
    try {
      await accountService("disputes").create({ orderReference: order, category: cat, description: text.trim(), evidenceReferences: files.map((f) => f.reference) });
      router.push(dashHref("buyer", "resolution"));
    } catch (e) { setErr(errorText(e, "Your report was not submitted. Nothing was changed.")); }
    setBusy(false);
  };
  const heads: [string, string][] = [
    ["Which order has the problem?", "Only orders in the 5-day window can be reported."],
    ["Which shipment?", "If an order has shipments from different merchants, pick the one with the problem."],
    ["What went wrong?", "Choose the problem that fits best."],
    ["Describe the problem", "Tell us what happened. Be specific. Include the part number and what you expected."],
    ["Add supporting evidence", "Add at least one clear photo. Up to 5 files."],
    ["Review your report", "Check everything before you submit."],
  ];
  const head = heads[i]!;
  const chosen = CATEGORIES.find((c) => c[0] === cat);
  return (
    <>
      <Link href={dashHref("buyer", "resolution")} className="mb-3 inline-flex items-center gap-1 text-sm font-bold text-brand"><Icon name="arrow-left" size={16} />Back to disputes</Link>
      <h1 className="font-display text-3xl font-extrabold">Report an order problem</h1>
      <p className="mb-6 mt-1 text-muted">Step {i + 1} of 6</p>
      <div className="pn mx-auto max-w-3xl !p-5 sm:!p-6">
        <ol className="mb-6 grid grid-cols-6 gap-1" aria-label="Progress">
          {STEPS.map((t, k) => (
            <li key={t} className="flex flex-col items-center gap-1 text-center">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold ${k < i ? "bg-brand text-white" : k === i ? "border-2 border-brand bg-tint text-brand" : "bg-tint text-muted"}`}>{k < i ? <Icon name="check" size={14} /> : k + 1}</span>
              <span className={`text-[11px] font-bold sm:text-xs ${k === i ? "" : "text-muted"}`}>{t}</span>
            </li>
          ))}
        </ol>
        <h2 className="font-display text-xl font-extrabold">{head[0]}</h2>
        <p className="mb-4 mt-1 text-sm text-muted">{head[1]}</p>
        {i === 0 && (orders.state === "loading" ? <Skeleton rows={3} /> : orders.state === "error" ? <ErrorBlock text={errorText(orders.error)} onRetry={orders.reload} />
          : (orders.data?.items.length ?? 0) === 0 ? <EmptyBlock icon="package" title="No orders to report" text={orders.state === "unconnected" ? "Orders are not available yet." : "Only delivered orders inside the 5-day window can be reported."} />
          : <div className="space-y-3">{orders.data!.items.map((o) => <Option key={o.reference} on={order === o.reference} onClick={() => setOrder(o.reference)}><span className="block font-bold">{o.reference} · {o.itemSummary}</span><span className="block text-sm text-muted">{o.counterpartyName} · {money(o.amount)}</span></Option>)}</div>)}
        {i === 1 && (picked ? <div className="rounded-2xl border border-line p-4 text-sm"><b>{picked.counterpartyName}</b><ul className="mt-1 list-disc pl-5 text-muted">{picked.lines.map((l, k) => <li key={k}>{l.quantity} × {l.title}</li>)}</ul></div> : <EmptyBlock icon="truck" title="No shipment" text="Choose an order first." />)}
        {i === 2 && <div className="space-y-3">{CATEGORIES.map((x) => (
          <Option key={x[0]} on={cat === x[0]} onClick={() => setCat(x[0])}>
            <span className="block font-bold">{x[1]}</span>
            <span className="block text-sm text-muted">{x[3]}</span>
          </Option>
        ))}</div>}
        {i === 3 && (
          <>
            <label className="block text-sm text-muted">What happened?<textarea className="fld" rows={6} maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} placeholder="Two of the four spark plugs arrived with cracked insulators." /></label>
            <p className="mt-1 text-xs text-muted">At least 20 characters. {text.length}/1000</p>
          </>
        )}
        {i === 4 && (
          <div className="grid gap-3 sm:grid-cols-3">
            {files.map((n, k) => (
              <div key={k} className="rounded-2xl border border-line bg-tint p-3">
                <span className="flex h-14 items-center justify-center rounded-xl bg-panel text-brand"><Icon name="camera" size={26} /></span>
                <p className="mt-2 truncate text-xs font-bold">{n.name}</p>
                <button type="button" className="mt-1 text-xs font-bold text-spark" onClick={() => setFiles(files.filter((_, j) => j !== k))}>Remove</button>
              </div>
            ))}
            {files.length < 5 && (
              <label className="flex min-h-[7rem] cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-brand/40 text-center text-sm font-bold text-brand hover:bg-tint">
                <Icon name="upload" size={22} />Add photos
                <span className="text-xs font-normal text-muted">JPG, PNG or PDF, up to 8 MB</span>
                <input type="file" multiple accept="image/jpeg,image/png,image/webp,application/pdf" className="sr-only" aria-label="Add photos or documents" disabled={busy} onChange={(e) => { const l = e.target.files; void addFiles(l).then(() => { e.target.value = ""; }); }} />
              </label>
            )}
          </div>
        )}
        {i === 5 && (
          <>
            <dl>
              {[["Order", order || "Not chosen"], ["Shipment", picked?.counterpartyName ?? "Not chosen"], ["Problem", chosen?.[1] ?? "Not chosen"], ["Description", text || "Not added"], ["Evidence", files.length ? files.map((f) => f.name).join(", ") : "None added"]].map(([a, b]) => (
                <div key={a} className="flex flex-col gap-0.5 border-t border-line py-3 first:border-0 sm:flex-row sm:gap-4"><dt className="w-40 shrink-0 text-sm text-muted">{a}</dt><dd className="min-w-0 flex-1 break-words text-sm font-bold">{b}</dd></div>
              ))}
            </dl>
            <p className="mt-4 flex items-start gap-2 rounded-xl bg-tint p-3 text-sm"><span className="text-brand"><Icon name="shield" size={18} /></span><span>When you submit, the merchant is notified and your payment for this shipment stays protected by Tòrkárà Shield while the dispute is reviewed.</span></p>
          </>
        )}
        {err && <p className="ferr mt-3" role="alert">{err}</p>}
        <div className="mt-7 flex justify-between gap-3">
          <button type="button" className="btn bl" disabled={i === 0} onClick={() => setI(Math.max(0, i - 1))}>Back</button>
          {last ? <button type="button" className="btn bs" disabled={busy} onClick={() => void submit()}>{busy ? "Submitting…" : "Submit report"}</button> : <button type="button" className="btn bs" disabled={busy} onClick={go}>Continue</button>}
        </div>
      </div>
    </>
  );
}

export function Resolution({ rest }: { rest: string[] }) {
  if (rest[0] === "report") return <ReportWizard />;
  if (rest[0]) return <AccountDetail role="buyer" resource="disputes" reference={decodeURIComponent(rest[0] === "dispute" && rest[1] ? rest[1] : rest[0])} />;
  return <CaseList />;
}
