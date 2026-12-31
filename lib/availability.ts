"use client";
import { useEffect, useState } from "react";

/**
 * Availability checks for names that must be unique and, for usernames, can never be changed once chosen.
 * Only the server can know what is taken, so `checkAvailability` talks to the availability service. Until that
 * service is connected it returns null ("cannot tell") and the form shows nothing instead of guessing.
 */
export type NameKind = "username" | "store-username" | "business-name";
export type Availability = "idle" | "checking" | "available" | "taken";

/** Ask the server whether a name is free. Return null when the service cannot answer. The backend must also enforce uniqueness on submit. */
export async function checkAvailability(kind: NameKind, value: string, signal: AbortSignal): Promise<"available" | "taken" | null> {
  void kind; void value; void signal;
  return null;
}

/** Checks as soon as a valid value is typed (after a short pause), cancelling any older check. */
export function useAvailability(kind: NameKind, value: string, valid: boolean): Availability {
  const [state, setState] = useState<{ v: string; s: Availability }>({ v: "", s: "idle" });
  useEffect(() => {
    if (!valid || !value) return;
    const ctl = new AbortController();
    const t = setTimeout(async () => {
      setState({ v: value, s: "checking" });
      try {
        const r = await checkAvailability(kind, value, ctl.signal);
        if (!ctl.signal.aborted) setState({ v: value, s: r ?? "idle" });
      } catch { if (!ctl.signal.aborted) setState({ v: value, s: "idle" }); }
    }, 400);
    return () => { clearTimeout(t); ctl.abort(); };
  }, [kind, value, valid]);
  return valid && state.v === value ? state.s : "idle";
}
