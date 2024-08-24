import { TonIcon } from "@/shared/icons/Ton/TonIcon.tsx";
import { TComponent } from "@/shared/utils/types/TComponent.ts";

interface IBottomTabItem {
  id: number;
  icon: TComponent;
  text: string;
}

export const bottomTabsConfig: IBottomTabItem[] = [
  {
    id: 1,
    icon: TonIcon,
    text: "Home",
  },
  {
    id: 1,
    icon: TonIcon,
    text: "Game",
  },
  {
    id: 1,
    icon: TonIcon,
    text: "Profile",
  },
];
