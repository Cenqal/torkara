"use client";
import type { FormEvent, ReactNode } from "react";
import { clearError, validateField, validateForm } from "@/lib/validate";

/**
 * Form with the platform-wide validation behaviour. Required fields are checked on submit and
 * problems show as red text under the field. It never sends anything anywhere: the real action needs a backend service.
 */
export function NoSubmitForm({ children, className, onValid }: { children: ReactNode; className?: string; onValid?: () => void }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm(e.currentTarget)) onValid?.();
  };
  return (
    <form noValidate className={className} onSubmit={submit} onBlur={(e) => validateField(e.target as Element)} onInput={(e) => clearError(e.target as Element)} onChange={(e) => clearError(e.target as Element)}>
      {children}
    </form>
  );
}
