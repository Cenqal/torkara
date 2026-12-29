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
import { SellerCases } from "../seller-common/Cases";
import { SellerReviews } from "../seller-common/Reviews";
import { SellerReports } from "../seller-common/Reports";
import { SellerPromotions } from "../seller-common/Promotions";
import { SellerAdvertising } from "../seller-common/Advertising";
import { Storefront } from "../seller-common/Storefront";
import { DistributorCatalogue } from "../seller-common/Catalogue";
import { DistributorDealers } from "../seller-common/Dealers";

const role = "distributor" as const;
export const distributorPages: DashRegistry = {
  "": () => createElement(OverviewPage, { role }),
  orders: ({ rest }) => createElement(OrdersPage, { role, rest }),
  cases: ({ rest }) => createElement(SellerCases, { role, rest }),
  offers: () => createElement(OffersPage, { role }),
  messages: () => createElement(MessagesPage, { role }),
  catalogue: () => createElement(DistributorCatalogue),
  dealers: () => createElement(DistributorDealers),
  wallet: ({ rest }) => (rest[0] === "setup" ? createElement(WalletSetup, { role }) : createElement(WalletPage, { role })),
  reviews: () => createElement(SellerReviews, { role }),
  reports: () => createElement(SellerReports, { role }),
  promotions: () => createElement(SellerPromotions),
  advertising: () => createElement(SellerAdvertising, { role }),
  storefront: ({ rest }) => createElement(Storefront, { role, rest }),
  notifications: () => createElement(NotificationsPage, { role }),
  settings: ({ rest }) => createElement(SettingsPage, { role, rest }),
};
