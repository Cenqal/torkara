"use client";
import { useState } from "react";
import { formatMoney } from "@/lib/format";

/** Interactive illustration of how commission and VAT on commission come off a sale. Uses the policy rates passed in. */
export function PayoutEstimator({ rate, vat }: { rate: number; vat: number }) {
  const [price, setPrice] = useState(250000);
  const comm = Math.round((price * rate) / 100);
  const v = Math.round((comm * vat) / 100);
  const net = price - comm - v;
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
      <div>
        <h3 className="font-display text-xl font-extrabold">Estimate your payout</h3>
        <p className="mt-1 text-sm text-muted">Drag to set the final item price.</p>
        <label htmlFor="cmr" className="mt-6 block text-sm font-bold text-muted">Final item price</label>
        <p className="font-display text-4xl font-extrabold text-brand sm:text-5xl">{formatMoney(price)}</p>
        <input id="cmr" type="range" min={0} max={5000000} step={1000} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="cmr mt-4 w-full" style={{ ["--p" as string]: `${(price / 5000000) * 100}%` }} aria-describedby="cmn" />
        <div className="mt-1 flex justify-between text-xs text-muted"><span>{formatMoney(0)}</span><span>{formatMoney(5000000)}</span></div>
      </div>
      <div className="self-start rounded-2xl border border-line p-5">
        <h3 className="font-display font-bold">Your payout</h3>
        <p className="mt-4 flex justify-between gap-3 text-sm"><span className="text-muted">Final item price</span><b>{formatMoney(price)}</b></p>
        <p className="mt-3 flex justify-between gap-3 text-sm"><span className="text-muted">Tòrkárà commission ({rate}%, before VAT)</span><b className="text-spark">−{formatMoney(comm)}</b></p>
        <p className="mt-3 flex justify-between gap-3 text-sm"><span className="text-muted">VAT on commission ({vat}%)</span><b className="text-spark">−{formatMoney(v)}</b></p>
        <div className="my-4 border-t border-line" />
        <p className="text-sm font-bold">You receive</p>
        <p className="font-display text-4xl font-extrabold text-brand">{formatMoney(net)}</p>
        <p id="cmn" className="mt-3 text-sm text-muted">Commission applies to the final item price, whether listed or agreed by offer, after any seller-funded discount. Discounts funded by Tòrkárà do not reduce your payout. Product VAT and GIGL delivery fees are excluded. VAT on the commission is a government tax on our service, shown as its own line.</p>
      </div>
    </div>
  );
}
