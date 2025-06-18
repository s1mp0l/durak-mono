import { useIntegration } from "@telegram-apps/react-router-integration";
import {
  bindMiniAppCSSVars,
  bindThemeParamsCSSVars,
  bindViewportCSSVars,
  initNavigator,
  initSwipeBehavior,
  useLaunchParams,
  useMiniApp,
  useThemeParams,
  useViewport,
} from "@telegram-apps/sdk-react";
import { AppRoot } from "@telegram-apps/telegram-ui";
import { type FC, useEffect, useMemo } from "react";
import { Navigate, Route, Router, Routes } from "react-router-dom";

import { routes, routesNoLayout } from "@/app/navigation/routes.tsx";
import { Layout } from "@/app/layout/Layout.tsx";
import { WebSocketProvider } from "@/shared/contexts/WebSocketContext";

export const App: FC = () => {
  const lp = useLaunchParams();
  const miniApp = useMiniApp();
  const themeParams = useThemeParams();
  const viewport = useViewport();
  const [swipeBehavior] = initSwipeBehavior();

  useEffect(() => bindMiniAppCSSVars(miniApp, themeParams), [miniApp, themeParams]);

  useEffect(() => bindThemeParamsCSSVars(themeParams), [themeParams]);

  useEffect(() => viewport && bindViewportCSSVars(viewport), [viewport]);

  useEffect(() => {
    if (swipeBehavior.supports("disableVerticalSwipe")) {
      swipeBehavior.disableVerticalSwipe();
    }
  }, [swipeBehavior]);

  // Create a new application navigator and attach it to the browser history, so it could modify
  // it and listen to its changes.
  const navigator = useMemo(() => initNavigator("app-navigation-state"), []);
  const [location, reactNavigator] = useIntegration(navigator);

  // Don't forget to attach the navigator to allow it to control the BackButton state as well
  // as browser history.
  useEffect(() => {
    navigator.attach();

    return () => navigator.detach();
  }, [navigator]);

  return (
    <AppRoot
      appearance={miniApp.isDark ? "dark" : "light"}
      platform={["macos", "ios"].includes(lp.platform) ? "ios" : "base"}
    >
      <WebSocketProvider>
        <Router location={location} navigator={reactNavigator}>
          <Routes>
            <Route path={"/"} element={<Layout />}>
              {routes.map((route) => <Route key={`route ${route.path}`} {...route} />)}

              <Route path={"*"} element={<Navigate to={"/greeting"} />} />
            </Route>

            {routesNoLayout.map((route) => <Route key={`route ${route.path}`} {...route} />)}
          </Routes>
        </Router>
      </WebSocketProvider>
    </AppRoot>
  );
};
