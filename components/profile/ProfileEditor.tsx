"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { PendingButton } from "@/components/ui/primitives";
import { AreaField } from "../dashboard/ui";
import { useToast } from "@/components/ui/Toast";
import { DEFAULT_CHARACTER, useProfileLook } from "./ProfileContext";
import { BANNERS, CHARS, Banner, Character } from "./Character";

const ring = (on: boolean) => `mx-auto rounded-full p-0.5 transition ${on ? "ring-4 ring-brand" : "ring-1 ring-line hover:ring-2 hover:ring-brand"}`;

/** Individual account public profile: link, live preview, character, character background, banner colour, username and bio. */
export function ProfileEditor() {
  const look = useProfileLook();
  const ch = look.character ?? DEFAULT_CHARACTER;
  const cc = look.background;
  const toast = useToast();
  const setCh = (i: number) => { look.setLook({ character: i }); toast.success("Character updated."); };
  const setCc = (i: number | null) => look.setLook({ background: i });
  const [bc, setBc] = useState(0);
  const [un] = useState("");
  const [bio, setBio] = useState("");
  return (
    <div>
      <div className="rounded-2xl border border-line bg-tint p-4">
        <p className="flex items-center gap-2 text-sm font-bold"><Icon name="link" size={18} />Public profile link</p>
        <div className="mt-2 flex flex-col gap-2">
          <input readOnly className="fld !mt-0 min-w-0 flex-1 text-sm" aria-label="Public profile link" value={un ? `https://torkara.com/people/${un}` : ""} placeholder="Choose a username to get your link" />
          <div className="flex flex-wrap gap-2">
            <PendingButton small className="flex-1 sm:flex-none">Copy</PendingButton>
            <PendingButton small tone="outline" className="flex-1 sm:flex-none">View</PendingButton>
            <PendingButton small tone="outline" className="flex-1 sm:flex-none">Share</PendingButton>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-sm font-bold">How your profile looks to others</p>
        <section className="overflow-hidden rounded-[28px] border border-line bg-panel" style={{ boxShadow: "0 2px 4px rgba(11,27,77,.04),0 24px 60px rgba(11,27,77,.10)" }}>
          <Banner index={bc} className="h-28 sm:h-44" />
          <div className="px-4 pb-6 sm:px-8 sm:pb-8">
            <div className="relative z-10 -mt-12 flex items-end sm:-mt-16"><span className="inline-flex h-24 w-24 overflow-hidden rounded-full shadow-xl ring-4 ring-white sm:h-32 sm:w-32"><Character index={ch} bg={cc} /></span></div>
            <div className="mt-3 min-w-0">
              <h2 className="truncate font-display text-2xl font-extrabold sm:text-3xl">Your name</h2>
              <p className="truncate text-sm text-muted">@{un || "username"}</p>
            </div>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed">{bio.trim() ? bio : <span className="text-muted">Your bio will show here.</span>}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[15px]"><span><b className="font-display font-extrabold">0</b> <span className="text-muted">Following</span></span><span><b className="font-display font-extrabold">0</b> <span className="text-muted">Reviews</span></span></div>
          </div>
        </section>
      </div>

      <fieldset className="mt-4">
        <legend className="text-sm font-bold">Choose your character</legend>
        <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8" role="group">
          {CHARS.map((c, i) => (
            <button key={c.n} type="button" className={ring(ch === i)} aria-pressed={ch === i} aria-label={c.n} title={c.n} onClick={() => setCh(i)}>
              <span className="block h-14 w-14 overflow-hidden rounded-full"><Character index={i} bg={cc} /></span>
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-4">
        <legend className="text-sm font-bold">Character background</legend>
        <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8" role="group">
          {[-1, ...BANNERS.map((_, j) => j)].map((j) => {
            const on = (cc ?? -1) === j, nm = j < 0 ? "Original" : BANNERS[j]!.n;
            return (
              <button key={j} type="button" className={ring(on)} aria-pressed={on} aria-label={nm} title={nm} onClick={() => setCc(j < 0 ? null : j)}>
                <span className="block h-14 w-14 overflow-hidden rounded-full"><Character index={ch} bg={j < 0 ? null : j} /></span>
              </button>
            );
          })}
        </div>
      </fieldset>
      <fieldset className="mt-4">
        <legend className="text-sm font-bold">Banner colour</legend>
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6" role="group">
          {BANNERS.map((b, j) => (
            <button key={b.n} type="button" aria-pressed={bc === j} onClick={() => setBc(j)} className={`rounded-2xl border-2 p-2 text-center text-xs font-bold ${bc === j ? "border-brand" : "border-line"}`}>
              <span className="mb-1 block h-8 rounded-lg" style={{ background: b.bg }} />{b.n}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="mt-4 block text-sm text-muted">Username
        <span className="mt-1 flex items-center rounded-xl border-2 border-line bg-panel focus-within:border-brand"><span className="pl-3 font-bold text-muted">@</span>
          <input className="min-w-0 flex-1 bg-transparent p-3 !outline-none focus:!outline-none focus-visible:!outline-none text-[15px]" maxLength={30} readOnly aria-readonly="true" placeholder="Set when you sign up" value={un} />
        </span>
        <span className="mt-1 block text-xs text-muted">Your username is set when you sign up and cannot be changed.</span>
      </label>
      <label className="mt-3 block text-sm text-muted">Short bio<textarea className="fld" rows={2} maxLength={160} placeholder="e.g. Corolla owner in Lagos. Looking for genuine parts." value={bio} onChange={(e) => setBio(e.target.value)} /></label>
      <PendingButton className="mt-4">Save profile</PendingButton>
    </div>
  );
}
