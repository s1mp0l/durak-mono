import { createElement, FC, useState } from "react";
import { bottomTabsConfig } from "@/app/layout/Tabs.ts";
import { Link } from "@/shared/components/Link/Link.tsx";
import { FixedLayout, Tabbar } from "@telegram-apps/telegram-ui";
import { Outlet } from "react-router-dom";
import { UserAvatar } from "@/shared/components/UserAvatar/UserAvatar.tsx";
import s from "./Layout.module.css";

export const Layout: FC = () => {
  const [currentTab, setCurrentTab] = useState(bottomTabsConfig[0].id);

  return (
    <>
      <FixedLayout
        vertical={"top"}
        style={{ padding: 16, display: "flex", justifyContent: "flex-end", zIndex: 100 }}
      >
        <UserAvatar withUsername />
      </FixedLayout>

      <div className={s.pageOuter}>
        <div className={s.pageInner}>
          <Outlet />
        </div>
      </div>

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
