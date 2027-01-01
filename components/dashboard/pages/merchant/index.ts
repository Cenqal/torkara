import { createElement } from "react";
import type { DashRegistry } from "../../registry";
import { OverviewPage } from "../../shared/OverviewPage";
import { OrdersPage } from "../../shared/OrdersPage";
import { OffersPage } from "../../shared/OffersPage";
import { MessagesPage } from "../../shared/MessagesPage";
import { WalletPage } from "../../shared/WalletPage";
import { WalletSetup } from "../../shared/WalletSetup";
import { NotificationsPage } from "../../shared/NotificationsPage";
import { SettingsPage } from "../../shared/SettingsPage";
import { SellerDisputes } from "../seller-common/Disputes";
import { SellerReviews } from "../seller-common/Reviews";
import { SellerReports } from "../seller-common/Reports";
import { SellerPromotions } from "../seller-common/Promotions";
import { SellerAdvertising } from "../seller-common/Advertising";
import { MerchantInventory } from "../seller-common/Inventory";

const role = "merchant" as const;
export const merchantPages: DashRegistry = {
  "": () => createElement(OverviewPage, { role }),
  orders: ({ rest }) => createElement(OrdersPage, { role, rest }),
  disputes: ({ rest }) => createElement(SellerDisputes, { role, rest }),
  offers: ({ rest }) => createElement(OffersPage, { role, rest }),
  messages: () => createElement(MessagesPage, { role }),
  inventory: ({ rest }) => createElement(MerchantInventory, { rest }),
  wallet: ({ rest }) => (rest[0] === "setup" ? createElement(WalletSetup, { role }) : createElement(WalletPage, { role })),
  reviews: () => createElement(SellerReviews, { role }),
  reports: () => createElement(SellerReports, { role }),
  promotions: () => createElement(SellerPromotions),
  advertising: () => createElement(SellerAdvertising, { role }),
  notifications: () => createElement(NotificationsPage, { role }),
  settings: ({ rest }) => createElement(SettingsPage, { role, rest }),
};
