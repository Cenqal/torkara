"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { PendingButton } from "@/components/ui/primitives";
import { formatMoney } from "@/lib/format";
import { NG_STATES } from "@/lib/content/ng-states";

const COUNTRIES = ["Nigeria", "Ghana", "Kenya", "United Kingdom", "United States"];

function Row({ a, b, cls = "" }: { a: string; b: string; cls?: string }) {
  return <p className={`flex justify-between text-sm ${cls}`}><span>{a}</span><span>{b}</span></p>;
}
function TextField({ label, ph, type = "text", req }: { label: string; ph?: string; type?: string; req?: boolean }) {
  return <label className="mt-3 block text-sm text-muted">{label}{req && <span aria-hidden="true"> *</span>}<input className="fld" type={type} placeholder={ph} /></label>;
}

/** Checkout layout. The cart is empty and paying needs the wallet, orders and delivery services, so Pay stays unavailable. */
export function CheckoutPage() {
  const [country, setCountry] = useState("Nigeria");
  const [coupon, setCoupon] = useState(false);
  const ng = country === "Nigeria";
  return (
    <>
      <h1 className="mb-5 font-display text-3xl font-extrabold">Checkout</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <div className="pn">
            <h2 className="font-display font-bold">Delivery address</h2>
            <p className="text-sm text-muted">Used for Doorstep Delivery. For Pickup Station we only need the recipient’s name and phone.</p>
            <label className="mt-3 block text-sm text-muted">Country<select className="fld" value={country} onChange={(e) => setCountry(e.target.value)}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></label>
            <TextField label="Recipient’s full name" ph="Full name" req />
            <TextField label="Phone number" ph="+234 800 000 0000" type="tel" req />
            {ng ? (
              <label className="mt-3 block text-sm text-muted">State <span aria-hidden="true">*</span><select className="fld" aria-label="State" defaultValue=""><option value="">Choose your state</option>{NG_STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
            ) : <TextField label="State / Province / Region" ph="State" req />}
            <TextField label="City" ph="City" req />
            <TextField label="Area" ph="e.g. Allen" />
            <TextField label="Street address" ph="House number and street" req />
            <label className="mt-3 block text-sm text-muted">Additional address instructions <span className="text-xs">(optional)</span><textarea className="fld" rows={2} maxLength={200} placeholder="Landmark, gate colour, who to ask for" /></label>
            <p className="mt-2 text-xs text-muted">Delivery prices appear automatically once your name, phone number and address are complete.</p>
            {!ng && <p className="mt-3 rounded-xl bg-[#FFF7DC] p-3 text-sm text-[#0B1B4D]">Delivery is only available within Nigeria for now.</p>}
          </div>
          <div className="pn">
            <h2 className="font-display font-bold">Shipments</h2>
            <p className="mt-2 text-sm text-muted">Your cart is empty. Each merchant’s items ship and are priced by GIG Logistics as their own shipment.</p>
          </div>
          <div className="pn">
            <h2 className="font-display font-bold">Coupon</h2>
            {coupon ? (
              <div className="mt-2 flex gap-2"><input className="fld !mt-0 flex-1 uppercase" placeholder="Enter coupon code" aria-label="Coupon code" /><PendingButton title="Coupons are available when the orders service is connected">Apply</PendingButton></div>
            ) : <button type="button" className="mt-1 text-sm font-extrabold text-brand" onClick={() => setCoupon(true)}>Have a coupon code?</button>}
          </div>
          <div className="pn">
            <h2 className="font-display font-bold">Pay for your parts</h2>
            <p className="text-sm text-muted">Payments on Tòrkárà are made from your Tòrkárà Wallet.</p>
            <div className="mt-3 rounded-xl border-2 border-brand p-3"><b>Tòrkárà Wallet</b><p className="text-sm text-muted">Balance {formatMoney(0)}</p></div>
            <div className="mt-2"><Link href="/dashboard/buyer/wallet" className="btn bl sm">Top up wallet</Link></div>
            <p className="mt-3 rounded-xl bg-[#FFF7DC] p-3 text-sm text-[#0B1B4D]">You need a wallet PIN to pay with your wallet. <Link href="/dashboard/buyer/wallet/setup" className="font-extrabold text-brand">Set up your wallet</Link></p>
          </div>
        </div>
        <div className="pn h-fit">
          <h2 className="font-display font-bold">Summary</h2>
          <div className="my-3 space-y-1.5"><Row a="Subtotal" b={formatMoney(0)} /></div>
          <p className="mb-3 flex justify-between border-t border-line pt-3 font-bold"><span>Products</span><span>{formatMoney(0)}</span></p>
          <div className="mb-3 space-y-1.5 text-sm"><Row a="Total delivery" b={formatMoney(0)} cls="font-bold" /></div>
          <p className="mb-3 flex justify-between border-t border-line pt-3 text-lg font-bold"><span>Final payable</span><span className="font-display">{formatMoney(0)}</span></p>
          <p className="mb-3 flex items-start gap-2 rounded-xl bg-tint p-3 text-sm text-brand"><span className="mt-0.5 shrink-0"><Icon name="shield" size={22} /></span><span><b>Tòrkárà Shield</b><br /><span className="text-muted">Each shipment is protected separately until you confirm the part fits, or 5 days after that shipment is delivered. Delivery fees are not part of the protected amount.</span></span></p>
          <PendingButton className="w-full" title="Paying is available when the wallet and orders services are connected">Pay from wallet</PendingButton>
          <p className="mt-2 text-xs text-muted">You will confirm with your 4-digit wallet PIN in a pop-up once payments are connected.</p>
        </div>
      </div>
    </>
  );
}
