import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import ChatHome from "./components/ChatHome";
import ProfilePage from "./components/ProfilePage";
import PointsPage from "./components/PointsPage";
import RedemptionPage from "./components/RedemptionPage";
import PurchasesPage from "./components/PurchasesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: ChatHome },
      { path: "profile", Component: ProfilePage },
      { path: "points", Component: PointsPage },
      { path: "redemption", Component: RedemptionPage },
      { path: "purchases", Component: PurchasesPage },
    ],
  },
]);
