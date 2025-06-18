import type { ComponentType, JSX } from "react";
import { GreetingPage } from "@/pages/GreetingPage/GreetingPage.tsx";
import { IndexPage } from "@/pages/demo/IndexPage/IndexPage.tsx";
import { OnlineGamePage } from "@/pages/OnlineGamePage/OnlineGamePage.tsx";
import { OnlinePage } from "@/pages/OnlinePage/OnlinePage.tsx";
import { InitDataPage } from "@/pages/demo/InitDataPage/InitDataPage.tsx";
import { ThemeParamsPage } from "@/pages/demo/ThemeParamsPage/ThemeParamsPage.tsx";
import { LaunchParamsPage } from "@/pages/demo/LaunchParamsPage/LaunchParamsPage.tsx";
import { TONConnectPage } from "@/pages/demo/TONConnectPage/TONConnectPage.tsx";
import { OfflineGamePage } from "@/pages/OfflineGamePage/OfflineGamePage.tsx";

interface Route {
  index?: boolean;
  path?: string;
  Component: ComponentType;
  title?: string;
  icon?: JSX.Element;
}

export const routes: Route[] = [
  { index: true, Component: GreetingPage },
  { path: "/online", Component: OnlinePage },
  { path: "/profile", Component: IndexPage },

  // TODO DROP
  { path: "/demo", Component: IndexPage },
  { path: "/demo/init-data", Component: InitDataPage, title: "Init Data" },
  {
    path: "/demo/theme-params",
    Component: ThemeParamsPage,
    title: "Theme Params",
  },
  {
    path: "/demo/launch-params",
    Component: LaunchParamsPage,
    title: "Launch Params",
  },
  {
    path: "/demo/ton-connect",
    Component: TONConnectPage,
    title: "TON Connect",
  },
];

export const routesNoLayout: Route[] = [
  { path: "/offline", Component: OfflineGamePage },
  { path: "/game/:pin", Component: OnlineGamePage },
];
