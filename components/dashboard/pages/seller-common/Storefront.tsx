"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { StoreBanner } from "@/components/profile/Character";
import { Icon } from "@/components/ui/Icon";
import { dashHref, type DashRole } from "../../nav";
import { DashTitle, PendingButton } from "../../ui";

const BANNERS = [
  ["Brand blue", "linear-gradient(120deg,#275EED,#1C46C4)"], ["Orange", "linear-gradient(120deg,#F17730,#D85F1A)"], ["Navy", "linear-gradient(120deg,#0B1B4D,#14307A)"],
  ["Gold", "linear-gradient(120deg,#E0A100,#B88300)"], ["Sky", "linear-gradient(120deg,#E6ECFD,#C9D4F5)"], ["Peach", "linear-gradient(120deg,#FDEBDD,#FBD5B8)"],
] as const;
const VIS = [
  ["everyone", "Everyone", "Anyone with the link, including people who are not signed in.", "globe"],
  ["members", "Signed-in users", "Only people signed in to Tòrkárà.", "user"],
  ["followers", "Followers only", "Only people who follow your store.", "users"],
  ["private", "Only me", "Hidden from everyone. Your products stay in search.", "lock"],
] as const;
const SECS = [
  ["look", "Logo and banner colour", "camera", "Add your logo"],
  ["link", "Store link and username", "link", "Your public link"],
  ["about", "Bio and About", "book", "Tell buyers about your store"],
  ["privacy", "Who can see your profile", "eye", "Everyone"],
  ["people", "Followers and following", "users", "0 followers · 0 following"],
] as const;

function Look() {
  const [bc, setBc] = useState(0);
  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-line"><StoreBanner index={bc} className="aspect-[3/1] w-full" /></div>
      <fieldset className="mt-4">
        <legend className="text-sm font-bold">Banner colour</legend>
        <div className="mt-2 grid grid-cols-6 gap-2 sm:max-w-md" role="group">
          {BANNERS.map(([n, bg], i) => (
            <button key={n} type="button" aria-pressed={bc === i} aria-label={n} title={n} onClick={() => setBc(i)} className={`mx-auto rounded-full p-0.5 transition ${bc === i ? "ring-4 ring-brand" : "ring-1 ring-line hover:ring-2 hover:ring-brand"}`}><span className="block h-9 w-9 rounded-full" style={{ background: bg }} /></button>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 rounded-2xl border border-line p-3">
        <div className="flex items-center gap-4">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[22%] bg-tint text-brand"><Icon name="store" size={28} /></span>
          <div className="min-w-0 flex-1"><p className="text-sm font-bold">Store logo</p><p className="text-xs text-muted">Square, 512 × 512 px. Shown as a circle.</p></div>
        </div>
        <label className="btn bl sm mt-3 w-full cursor-pointer justify-center sm:w-auto"><Icon name="camera" size={16} />Add store logo<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" aria-label="Upload store logo" /></label>
      </div>
      <PendingButton className="mt-4">Save</PendingButton>
    </>
  );
}
function LinkSec() {
  return (
    <>
      <div className="rounded-2xl border border-line bg-tint p-4">
        <p className="flex items-center gap-2 text-sm font-bold"><Icon name="link" size={18} />Public store link</p>
        <div className="mt-2 flex flex-col gap-2">
          <input readOnly className="fld !mt-0 min-w-0 flex-1 text-sm" aria-label="Public store link" placeholder="Your link appears once your store is active" />
          <div className="flex flex-wrap gap-2"><PendingButton small>Copy</PendingButton><PendingButton tone="outline" small>View</PendingButton><PendingButton tone="outline" small>Share</PendingButton></div>
        </div>
      </div>
      <label className="mt-5 block text-sm text-muted">Store username
        <span className="mt-1 flex items-center rounded-xl border-2 border-line bg-panel focus-within:border-brand"><span className="pl-3 font-bold text-muted">@</span><input className="min-w-0 flex-1 bg-transparent p-3 !outline-none focus:!outline-none focus-visible:!outline-none text-[15px]" maxLength={30} readOnly aria-readonly="true" placeholder="Set when you register" /></span>
        <span className="mt-1 block text-xs text-muted">Your store username is set when you register and cannot be changed.</span>
      </label>
    </>
  );
}
function About() {
  const [bio, setBio] = useState("");
  const [about, setAbout] = useState("");
  return (
    <>
      <label className="mt-3 block text-sm font-bold">Bio<textarea className="fld !mt-1 font-normal" rows={2} maxLength={120} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="e.g. Specialists in brake systems and components." /></label>
      <p className="mt-1 text-right text-xs text-muted">{bio.length}/120</p>
      <label className="mt-3 block text-sm font-bold">About<textarea className="fld !mt-1 font-normal" rows={6} maxLength={600} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Tell buyers who you are, what you stock, how long you have traded and how you look after customers." /></label>
      <p className="mt-1 text-right text-xs text-muted">{about.length}/600</p>
      <PendingButton className="mt-3">Save</PendingButton>
    </>
  );
}
function Privacy() {
  const [vis, setVis] = useState("everyone");
  return (
    <div role="radiogroup" aria-label="Who can see your profile" className="grid gap-2 sm:grid-cols-2">
      {VIS.map(([k, l, d, ic]) => (
        <button key={k} type="button" role="radio" aria-checked={vis === k} onClick={() => setVis(k)} className={`flex items-start gap-3 rounded-2xl border-2 p-3 text-left transition ${vis === k ? "border-brand bg-tint" : "border-line bg-panel hover:border-brand"}`}>
          <span className="mt-0.5 text-brand"><Icon name={ic} size={20} /></span>
          <span className="min-w-0 flex-1"><b className="block text-sm">{l}</b><span className="block text-xs text-muted">{d}</span></span>
          <span className={`mt-1 h-4 w-4 shrink-0 rounded-full border-2 ${vis === k ? "border-brand bg-brand shadow-[inset_0_0_0_3px_#fff]" : "border-line"}`} />
        </button>
      ))}
    </div>
  );
}
function People() {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-tint p-4 text-center"><b className="block font-display text-2xl font-extrabold">0</b><span className="text-xs text-muted">Followers</span></div>
        <div className="rounded-2xl bg-tint p-4 text-center"><b className="block font-display text-2xl font-extrabold">0</b><span className="text-xs text-muted">Following</span></div>
      </div>
      <h3 className="mt-5 text-sm font-bold">Followers</h3>
      <p className="py-3 text-sm text-muted">No followers yet.</p>
      <h3 className="mt-5 text-sm font-bold">Following</h3>
      <p className="py-3 text-sm text-muted">You are not following any stores yet. Open a store page and tap Follow.</p>
    </>
  );
}

function Block({ title, desc, first, children }: { title: string; desc: string; first?: boolean; children: ReactNode }) {
  return (
    <section className={first ? "" : "mt-8 border-t border-line pt-6"} aria-label={title}>
      <h3 className="font-display text-lg font-extrabold">{title}</h3>
      <p className="mb-4 mt-1 text-sm text-muted">{desc}</p>
      {children}
    </section>
  );
}

/** Settings → Storefront: how the store looks. */
export function StorefrontSettings() {
  return (
    <div>
      <Block first title="Logo and banner colour" desc="Your logo shows on your store page, in search, in messages and next to your products. Every store uses the same banner design, so you only choose its colour."><Look /></Block>
      <Block title="Store link and username" desc="Your public link is built from your username."><LinkSec /></Block>
      <Block title="Bio and About" desc="Your bio is the short line at the top of your store page. About is the longer story of your business, shown further down."><About /></Block>
    </div>
  );
}

/** Settings → Privacy: who can open the public store page. */
export function ProfileVisibility() {
  return <Block first title="Who can see your profile" desc="Choose who can open your public store page."><Privacy /></Block>;
}

/** Settings → Community: followers and following. */
export function CommunitySettings() {
  return <People />;
}
