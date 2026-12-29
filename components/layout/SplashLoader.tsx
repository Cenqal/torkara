"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Loader } from "@/components/layout/Loader";

/**
 * The Tòrkárà loader on the first load of a visit, as in the original design (about 1.2 seconds, shorter when the
 * device asks for reduced motion). It shows once per browser tab session; later page changes do not repeat it.
 */
const KEY = "tk.splash";
export function SplashLoader() {
  const [show, setShow] = useState(true);
  const path = usePathname() ?? "/";
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    if (seen) { setShow(false); return; }
    const ms = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 1200;
    const h = setTimeout(() => setShow(false), ms);
    return () => clearTimeout(h);
  }, []);
  if (!show) return null;
  const m = path === "/" ? "Loading the home page" : path.startsWith("/dashboard") ? "Loading your account" : path.startsWith("/p/") ? "Loading this item" : path.startsWith("/login") || path.startsWith("/signup") ? "Loading sign in" : "Loading the marketplace";
  return (
    <>
      <noscript><style>{"#tkload{display:none!important}"}</style></noscript>
      <Loader message={m} />
    </>
  );
}
