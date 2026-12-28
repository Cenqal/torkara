import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

/** Header + page container + footer, used by every public page. */
export function SiteShell({ children, bare }: { children: ReactNode; bare?: boolean }) {
  return (
    <>
      <SiteHeader />
      {bare ? children : <main className="mx-auto max-w-[105rem] px-4 py-6 sm:px-8">{children}</main>}
      <SiteFooter />
    </>
  );
}
