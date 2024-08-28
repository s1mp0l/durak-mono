import { TComponent } from "@/shared/utils/types/TComponent.ts";
import { HeartsIcon } from "@/shared/Icons/HeartsIcon/HeartsIcon.tsx";
import { SpadesIcon } from "@/shared/Icons/SpadesIcon/SpadesIcon.tsx";
import { DiamondsIcon } from "@/shared/Icons/DiamondsIcon/DiamondsIcon.tsx";
import { ClubsIcon } from "@/shared/Icons/ClubsIcon/ClubsIcon.tsx";

interface IBottomTabItem {
  id: number;
  icon: TComponent;
  text: string;
  to: string;
}

export const bottomTabsConfig: IBottomTabItem[] = [
  {
    id: 1,
    icon: HeartsIcon,
    text: "Home",
    to: "/",
  },
  {
    id: 2,
    icon: SpadesIcon,
    text: "Play Online",
    to: "/online",
  },
  {
    id: 3,
    icon: DiamondsIcon,
    text: "Play Offline",
    to: "/offline",
  },
  {
    id: 4,
    icon: ClubsIcon,
    text: "Profile",
    to: "/profile",
  },
];
