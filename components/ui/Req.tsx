/** Red asterisk marking a required field. Decorative: the input itself carries `required`. */
export function Req() {
  return <span className="req" aria-hidden="true"> *</span>;
}

/** The one validation message used across the platform: red text directly under the field. */
export function FieldError({ children, id }: { children?: string; id?: string }) {
  if (!children) return null;
  return <p id={id} className="ferr" role="alert">{children}</p>;
}
