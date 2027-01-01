import { createElement, type ReactNode } from "react";
import type { DashRegistry } from "../../registry";
import { AdminOverview } from "./Overview";
import { AdminLookup } from "./Lookup";
import * as L from "./Lists";
import { AdminAdvertising } from "./Advertising";
import { AdminPromotions } from "./Promotions";
import { AdminDetailRoute } from "../../admin/Detail";

/** A section page, or a record's detail page when the URL is /dashboard/admin/{section}/view/{resource}/{reference}. */
const page = (section: string, make: (rest: string[]) => ReactNode): DashRegistry[string] => ({ rest }) => (rest[0] === "view" ? createElement(AdminDetailRoute, { section, rest }) : make(rest));

export const adminPages: DashRegistry = {
  "": () => createElement(AdminOverview),
  lookup: () => createElement(AdminLookup),
  "torkara-store": () => createElement(L.TorkaraStore),
  users: page("users", () => createElement(L.AdminUsers)),
  sellers: page("sellers", () => createElement(L.AdminSellers)),
  listings: page("listings", () => createElement(L.AdminListings)),
  orders: page("orders", () => createElement(L.AdminOrders)),
  delivery: page("delivery", () => createElement(L.AdminDelivery)),
  disputes: page("disputes", () => createElement(L.AdminDisputes)),
  advertising: page("advertising", () => createElement(AdminAdvertising)),
  promotions: page("promotions", (rest) => createElement(AdminPromotions, { rest })),
  coupons: page("coupons", () => createElement(AdminPromotions, { rest: ["coupons"] })),
  taxes: () => createElement(L.AdminTaxes),
  revenue: () => createElement(L.AdminRevenue),
  transactions: page("transactions", () => createElement(L.AdminTransactions)),
  reports: page("reports", () => createElement(L.AdminReports)),
  announcements: page("announcements", () => createElement(L.AdminAnnouncements)),
  staff: page("staff", () => createElement(L.AdminStaff)),
  "audit-log": page("audit-log", () => createElement(L.AdminAudit)),
  settings: () => createElement(L.AdminSettings),
};
