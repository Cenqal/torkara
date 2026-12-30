"use client";
import { useEffect, useState } from "react";
import { useViewer } from "@/lib/session";

/** "Welcome back, <first name | business name | Admin>". The name comes from the logged-in account; with no name it just says "Welcome back". */
export function WelcomeHeading() {
  const { displayName } = useViewer();
  return <>{displayName ? `Welcome back, ${displayName}` : "Welcome back"}</>;
}

const fmt = () => new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

/** Today's date, e.g. "Wednesday 30 December". Updates itself at midnight and whenever the tab becomes visible again. */
export function TodayDate() {
  const [d, setD] = useState("");
  useEffect(() => {
    let h: ReturnType<typeof setTimeout>;
    const tick = () => {
      setD(fmt());
      const n = new Date();
      const next = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1, 0, 0, 1).getTime() - n.getTime();
      clearTimeout(h);
      h = setTimeout(tick, Math.max(1000, next));
    };
    tick();
    const vis = () => { if (document.visibilityState === "visible") tick(); };
    document.addEventListener("visibilitychange", vis);
    return () => { clearTimeout(h); document.removeEventListener("visibilitychange", vis); };
  }, []);
  return <time suppressHydrationWarning dateTime={new Date().toISOString().slice(0, 10)}>{d}</time>;
}
