import { memo } from "react";
import { Image } from "@telegram-apps/telegram-ui";

const HeartsIcon = memo(() => (
  <Image src={"/icons/suits/hearts.svg"} />
));

HeartsIcon.displayName = "HeartsIcon";

export { HeartsIcon };
