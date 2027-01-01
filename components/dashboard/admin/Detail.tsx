"use client";
import Link from "next/link";
import { dashHref } from "../nav";
import { Card, DashTitle, EmptyBlock } from "../ui";
import { RESOURCES } from "./defs";
import { ResourceDetail } from "./ResourceDetail";
import type { ResourceKey } from "@/lib/admin/types";

const isResource = (v: string | undefined): v is ResourceKey => !!v && Object.prototype.hasOwnProperty.call(RESOURCES, v);

/** Detail route: /dashboard/admin/{section}/view/{resource}/{reference}. */
export function AdminDetailRoute({ section, rest }: { section: string; rest: string[] }) {
  const key = rest[1], ref = rest[2];
  if (!isResource(key) || !ref || RESOURCES[key].slug !== section) {
    return <><DashTitle>Not found</DashTitle><Card><EmptyBlock icon="search" title="No record found" cta={<Link className="btn bl sm" href={dashHref("admin", section)}>Back</Link>} /></Card></>;
  }
  return <ResourceDetail resource={key} reference={ref} />;
}
