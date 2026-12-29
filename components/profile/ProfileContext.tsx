"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/**
 * The look an individual account picked for its profile picture (character and background).
 * Purely cosmetic, so it is kept in this browser only until accounts exist. Nothing private is stored here.
 * Merchants and distributors do not use characters: they show the store logo they upload.
 */
interface Look { character: number | null; background: number | null }
interface Ctx extends Look { setLook: (l: Partial<Look>) => void }
const KEY = "tk.profile-look";
/** Every new individual account starts with the first character. A backend stores it at registration; nobody is asked to pick one. */
export const DEFAULT_CHARACTER = 0;
const C = createContext<Ctx>({ character: null, background: null, setLook: () => {} });
export const useProfileLook = () => useContext(C);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [look, setState] = useState<Look>({ character: null, background: null });
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Look> | null;
      if (v && (typeof v.character === "number" || v.character === null)) setState({ character: v.character ?? null, background: typeof v.background === "number" ? v.background : null });
    } catch { /* ignore */ }
  }, []);
  const setLook = useCallback((l: Partial<Look>) => {
    setState((cur) => {
      const n = { ...cur, ...l };
      try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* ignore */ }
      return n;
    });
  }, []);
  const value = useMemo(() => ({ ...look, setLook }), [look, setLook]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
