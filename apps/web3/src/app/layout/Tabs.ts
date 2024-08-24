import { TonIcon } from "@/shared/icons/Ton/TonIcon.tsx";
import { TComponent } from "@/shared/utils/types/TComponent.ts";

interface IBottomTabItem {
  id: number;
  icon: TComponent;
  text: string;
  to: string;
}

export const bottomTabsConfig: IBottomTabItem[] = [
  {
    id: 1,
    icon: TonIcon,
    text: "Home",
    to: "/",
  },
  {
    id: 2,
    icon: TonIcon,
    text: "Game",
    to: "/game",
  },
  {
    id: 3,
    icon: TonIcon,
    text: "Profile",
    to: "/profile",
  },
];
