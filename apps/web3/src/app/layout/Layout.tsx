import { createElement, FC, useState } from "react";
import { bottomTabsConfig } from "@/app/layout/Tabs.ts";
import { Link } from "@/shared/components/Link/Link.tsx";
import { Button, FixedLayout, Tabbar } from "@telegram-apps/telegram-ui";
import { Outlet } from "react-router-dom";
import { UserAvatar } from "@/shared/components/UserAvatar/UserAvatar.tsx";
import s from "./Layout.module.css";
import { getTelegramData } from "@telegram-apps/telegram-ui/dist/helpers/telegram";

export const Layout: FC = () => {
  const [currentTab, setCurrentTab] = useState(bottomTabsConfig[0].id);
  const webApp = getTelegramData();

  return (
    <>
      <FixedLayout
        vertical={"top"}
        style={{ padding: 16, display: "flex", justifyContent: "flex-end" }}
      >
        <Button onClick={() => webApp?.disableVerticalSwipes()}>
          {"Scroll"}
        </Button>

        <Button onClick={() => webApp?.disableClosingConfirmation()}>
          {"Confirmation"}
        </Button>

        <UserAvatar withUsername />
      </FixedLayout>

      <Outlet />

      <Tabbar className={s.tabBar}>
        {
          bottomTabsConfig.map(({
            id,
            text,
            icon,
            to,
          }) => (
            <Link to={to} key={id}>
              <Tabbar.Item
                text={text}
                selected={id === currentTab}
                className={s.tab}
                onClick={() => setCurrentTab(id)}
              >
                {createElement(icon)}
              </Tabbar.Item>
            </Link>
          ),
          )
        }
      </Tabbar>
    </>
  );
};
