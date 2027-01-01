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
import { Garage } from "./Garage";
import { BuyerReviews } from "./Reviews";
import { Saved } from "./Saved";
import { Resolution } from "./Resolution";
import { MyListings } from "./MyListings";

export const buyerPages: DashRegistry = {
  "": () => createElement(OverviewPage, { role: "buyer" }),
  orders: ({ rest }) => createElement(OrdersPage, { role: "buyer", rest }),
  resolution: ({ rest }) => createElement(Resolution, { rest }),
  reviews: () => createElement(BuyerReviews),
  offers: ({ rest }) => createElement(OffersPage, { role: "buyer", rest }),
  "my-listings": ({ rest }) => createElement(MyListings, { rest }),
  messages: () => createElement(MessagesPage, { role: "buyer" }),
  saved: ({ rest }) => createElement(Saved, { rest }),
  garage: () => createElement(Garage),
  wallet: ({ rest }) => (rest[0] === "setup" ? createElement(WalletSetup, { role: "buyer" }) : createElement(WalletPage, { role: "buyer" })),
  notifications: () => createElement(NotificationsPage, { role: "buyer" }),
  settings: ({ rest }) => createElement(SettingsPage, { role: "buyer", rest }),
};
