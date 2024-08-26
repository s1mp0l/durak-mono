import { memo } from "react";
import { Image } from "@telegram-apps/telegram-ui";

const SpadesIcon = memo(() => (
  <Image src={"/icons/suits/spades.svg"} />
));

SpadesIcon.displayName = "SpadesIcon";

export { SpadesIcon };
