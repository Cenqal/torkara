import { createElement } from "react";
import type { DashRegistry } from "../../registry";
import { AdminOverview } from "./Overview";
import { AdminLookup } from "./Lookup";
import * as L from "./Lists";
import { AdminAdvertising } from "./Advertising";
import { AdminPromotions } from "./Promotions";

export const adminPages: DashRegistry = {
  "": () => createElement(AdminOverview),
  lookup: () => createElement(AdminLookup),
  users: () => createElement(L.AdminUsers),
  sellers: () => createElement(L.AdminSellers),
  "official-store": () => createElement(L.OfficialStore),
  listings: () => createElement(L.AdminListings),
  orders: () => createElement(L.AdminOrders),
  delivery: () => createElement(L.AdminDelivery),
  disputes: () => createElement(L.AdminDisputes),
  advertising: () => createElement(AdminAdvertising),
  promotions: ({ rest }) => createElement(AdminPromotions, { rest }),
  coupons: () => createElement(AdminPromotions, { rest: ["coupons"] }),
  taxes: () => createElement(L.AdminTaxes),
  revenue: () => createElement(L.AdminRevenue),
  transactions: () => createElement(L.AdminTransactions),
  reports: () => createElement(L.AdminReports),
  announcements: () => createElement(L.AdminAnnouncements),
  "audit-log": () => createElement(L.AdminAudit),
  settings: () => createElement(L.AdminSettings),
};
