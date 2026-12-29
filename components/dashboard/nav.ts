/** Dashboard roles, sidebar entries and the URL segment each entry uses. */
export type DashRole = "buyer" | "merchant" | "distributor" | "admin";
export const DASH_ROLES: readonly DashRole[] = ["buyer", "merchant", "distributor", "admin"];

export interface NavItem {
  label: string;
  /** URL segment after /dashboard/<role>; empty string is the overview. */
  slug: string;
  icon: string;
}

export const ROLE_LABEL: Record<DashRole, string> = {
  admin: "Master Dashboard",
  buyer: "Individual account",
  merchant: "Merchant · blue tick",
  distributor: "Distributor · gold tick",
};
export const ROLE_ROOT: Record<DashRole, string> = { admin: "Admin", buyer: "My account", merchant: "My store", distributor: "My store" };

const i = (label: string, slug: string, icon: string): NavItem => ({ label, slug, icon });

export const NAV: Record<DashRole, readonly NavItem[]> = {
  admin: [
    i("Overview", "", "dash"), i("Reference lookup", "lookup", "search"), i("Users", "users", "users"), i("Sellers", "sellers", "shield"),
    i("Official store", "official-store", "store"), i("Listings", "listings", "layers"), i("Orders", "orders", "package"), i("Delivery", "delivery", "truck"),
    i("Disputes", "disputes", "scale"), i("Advertising", "advertising", "megaphone"), i("Promotions", "promotions", "tag"), i("Taxes", "taxes", "receipt"),
    i("Revenue", "revenue", "receipt"), i("Transactions", "transactions", "receipt"), i("Reports", "reports", "flag"), i("Announcements", "announcements", "megaphone"),
    i("Audit log", "audit-log", "clipboard"), i("Settings", "settings", "settings"),
  ],
  buyer: [
    i("Overview", "", "dash"), i("Orders", "orders", "package"), i("Disputes", "resolution", "scale"), i("Reviews", "reviews", "star"), i("My offers", "offers", "tag"),
    i("My listings", "my-listings", "package"), i("Messages", "messages", "inbox"), i("Saved parts", "saved", "heart"), i("My garage", "garage", "car"),
    i("Wallet", "wallet", "wallet"), i("Notifications", "notifications", "bell"), i("Settings", "settings", "settings"),
  ],
  merchant: [
    i("Overview", "", "dash"), i("Orders", "orders", "package"), i("Cases", "cases", "scale"), i("Offers", "offers", "tag"), i("Messages", "messages", "inbox"),
    i("Inventory", "inventory", "layers"), i("Wallet", "wallet", "wallet"), i("Reviews", "reviews", "star"), i("Reports", "reports", "flag"), i("Promotions", "promotions", "tag"),
    i("Advertising", "advertising", "megaphone"), i("Storefront", "storefront", "store"), i("Notifications", "notifications", "bell"), i("Settings", "settings", "settings"),
  ],
  distributor: [
    i("Overview", "", "dash"), i("Bulk orders", "orders", "package"), i("Cases", "cases", "scale"), i("Quotes & offers", "offers", "tag"), i("Messages", "messages", "inbox"),
    i("Catalogue", "catalogue", "book"), i("Dealer accounts", "dealers", "users"), i("Wallet", "wallet", "wallet"), i("Reviews", "reviews", "star"), i("Reports", "reports", "flag"),
    i("Promotions", "promotions", "tag"), i("Advertising", "advertising", "megaphone"), i("Storefront", "storefront", "store"), i("Notifications", "notifications", "bell"), i("Settings", "settings", "settings"),
  ],
};

export function isRole(v: string): v is DashRole {
  return (DASH_ROLES as readonly string[]).includes(v);
}
export const dashHref = (role: DashRole, path = "") => `/dashboard/${role}${path ? `/${path}` : ""}`;
