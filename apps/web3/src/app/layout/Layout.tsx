import { createElement, FC, PropsWithChildren, useState } from "react";
import { Tabbar } from "@telegram-apps/telegram-ui";
import { bottomTabsConfig } from "@/app/layout/Tabs.ts";

export const Layout: FC<PropsWithChildren> = ({ children }) => {
  const [currentTab, setCurrentTab] = useState(bottomTabsConfig[0].id);

  return (
    <>
      {children}

      <Tabbar>
        {
          bottomTabsConfig.map(({
            id,
            text,
            icon,
          }) => (
            <Tabbar.Item
              key={id}
              text={text}
              selected={id === currentTab}
              onClick={() => setCurrentTab(id)}
            >
              {createElement(icon)}
            </Tabbar.Item>
          ),
          )
        }
      </Tabbar>
    </>
  );
};
