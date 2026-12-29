import type { ComponentType } from "react";
import type { DashRole } from "./nav";

/** A dashboard page receives the URL segments that follow its top-level section, e.g. ["new"] for my-listings/new. */
export interface DashPageProps {
  /** Segments after the section slug. */
  rest: string[];
}
export type DashPage = ComponentType<DashPageProps>;
/** Map from the first URL segment ("" for the overview) to the page that renders it. */
export type DashRegistry = Record<string, DashPage>;
export type Registries = Record<DashRole, DashRegistry>;
