import { createElement, FC, useState } from "react";
import { bottomTabsConfig } from "@/app/layout/Tabs.ts";
import { Link } from "@/shared/components/Link/Link.tsx";
import { FixedLayout, Tabbar } from "@telegram-apps/telegram-ui";
import { Outlet } from "react-router-dom";

export const Layout: FC = () => {
  const [currentTab, setCurrentTab] = useState(bottomTabsConfig[0].id);

  return (
    <>
      {/* TODO DROP */}
      <FixedLayout vertical={"top"} style={{ padding: 16, display: "flex", justifyContent: "flex-end" }}>
        <Link key={"demo"} to={"/demo"}>
          {"TMA Demo"}
        </Link>
      </FixedLayout>

      <Outlet />

      <Tabbar>
        {
          bottomTabsConfig.map(({
            id,
            text,
            icon,
            to,
          }) => (
            <Tabbar.Item
              key={id}
              text={text}
              selected={id === currentTab}
              onClick={() => setCurrentTab(id)}
            >
              <Link to={to}>
                {createElement(icon)}
              </Link>
            </Tabbar.Item>
          ),
          )
        }
      </Tabbar>
    </>
  );
};
