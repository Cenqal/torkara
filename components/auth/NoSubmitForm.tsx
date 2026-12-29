"use client";
import type { ReactNode } from "react";

/** A form that does not submit anywhere: the real action needs a backend service. */
export function NoSubmitForm({ children }: { children: ReactNode }) {
  return <form onSubmit={(e) => e.preventDefault()}>{children}</form>;
}
