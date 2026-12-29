/**
 * One validation behaviour for every form on the site.
 * - Messages: "Enter your …", "Choose a …", "Enter a valid email address.", "Tick the box to continue."
 * - Appearance: red text under the field plus a red field border.
 * - Behaviour: checked on submit, the first problem is focused, the message clears as the person corrects it.
 * This is convenience only. Real validation happens on the server.
 */
import { notify } from "@/components/ui/Toast";

const ERR = "ferr";

function labelOf(el: HTMLElement): string {
  const lab = el.closest("label") ?? (el.id ? document.querySelector(`label[for="${el.id}"]`) : null);
  const raw = el.getAttribute("data-label") ?? el.getAttribute("aria-label") ?? lab?.firstChild?.textContent ?? lab?.textContent ?? "";
  return raw.replace(/\*/g, "").replace(/\(optional\)/i, "").trim().toLowerCase();
}

function messageFor(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string {
  const l = labelOf(el);
  if (el instanceof HTMLSelectElement) return `Choose ${/^[aeiou]/.test(l) ? "an" : "a"} ${l || "option"}.`;
  if (el instanceof HTMLInputElement && el.type === "checkbox") return "Tick the box to continue.";
  if (el instanceof HTMLInputElement && el.type === "email" && el.value) return "Enter a valid email address.";
  if (el.validity.tooShort) return `Your ${l || "entry"} is too short.`;
  return `Enter your ${l || "details"}.`;
}

export function clearError(el: Element) {
  el.removeAttribute("aria-invalid");
  el.classList.remove("invalid");
  const wrap = el.closest("label") ?? el.parentElement;
  wrap?.querySelectorAll(`:scope > .${ERR}`).forEach((n) => n.remove());
}

/** Checks one field when the person leaves it. */
export function validateField(el: Element) {
  if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) return;
  if (el.type === "checkbox" || el.disabled) return;
  clearError(el);
  if (el.checkValidity()) return;
  el.setAttribute("aria-invalid", "true");
  el.classList.add("invalid");
  const p = document.createElement("p");
  p.className = ERR;
  p.setAttribute("role", "alert");
  p.textContent = messageFor(el);
  (el.closest("label") ?? el.parentElement)?.appendChild(p);
}

/** Validates a form. Returns true when every required field is fine. */
export function validateForm(form: HTMLFormElement): boolean {
  let first: HTMLElement | null = null;
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((el) => {
    clearError(el);
    if (el.disabled || el.checkValidity()) return;
    el.setAttribute("aria-invalid", "true");
    el.classList.add("invalid");
    const p = document.createElement("p");
    p.className = ERR;
    p.setAttribute("role", "alert");
    p.textContent = messageFor(el);
    (el.closest("label") ?? el.parentElement)?.appendChild(p);
    first ??= el;
  });
  (first as HTMLElement | null)?.focus();
  if (first) notify("warning", "Check the highlighted fields.");
  return !first;
}
