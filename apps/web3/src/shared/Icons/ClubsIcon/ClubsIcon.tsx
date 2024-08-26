import { memo } from "react";
import { Image } from "@telegram-apps/telegram-ui";

const ClubsIcon = memo(() => (
  <Image src={"/icons/suits/clubs.svg"} />
));

ClubsIcon.displayName = "ClubsIcon";

export { ClubsIcon };
