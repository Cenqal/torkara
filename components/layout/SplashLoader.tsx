"use client";
import { useEffect } from "react";
import { firstLoad, pageMessage } from "@/lib/loader";

/**
 * First load of the site, as in the original design: shown on every full page load, not on later page changes.
 * The overlay itself is TkLoader; this only starts it once the page has loaded.
 */
export function SplashLoader() {
  useEffect(() => { firstLoad(pageMessage(window.location.pathname)); }, []);
  return null;
}
