"use client";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { FilterTabs } from "../../shared/FilterTabs";
import { Card, DataTable } from "../../ui";

/** Search box used at the top of admin lists. */
export function SearchBox({ placeholder }: { placeholder: string }) {
  return (
    <div className="relative mb-4">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"><Icon name="search" size={18} /></span>
      <input className="fld !mt-0 !rounded-full !pl-11" aria-label={placeholder} placeholder={placeholder} autoComplete="off" />
    </div>
  );
}

/** Admin list: optional search, filter tabs, and either a table or a stack of cards, each with its empty state. */
export function AdminList({
  search,
  tabs,
  columns,
  min,
  empty,
  extra,
  label,
}: {
  search?: string;
  tabs?: readonly string[];
  columns?: readonly string[];
  min?: number;
  empty: { icon?: string; title: string; text?: string };
  extra?: ReactNode;
  label?: string;
}) {
  const body = columns ? (
    <Card><DataTable columns={columns} min={min} empty={empty} /></Card>
  ) : (
    <Card><div className="py-6 text-center text-sm text-muted"><b className="block text-ink">{empty.title}</b>{empty.text}</div></Card>
  );
  return (
    <>
      {extra}
      {search && <SearchBox placeholder={search} />}
      {tabs ? <FilterTabs label={label} tabs={tabs.map((t) => [t, t] as const)}>{() => body}</FilterTabs> : body}
    </>
  );
}
