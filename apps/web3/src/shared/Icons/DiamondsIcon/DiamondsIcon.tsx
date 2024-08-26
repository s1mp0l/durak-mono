import { memo } from "react";
import { Image } from "@telegram-apps/telegram-ui";

const DiamondsIcon = memo(() => (
  <Image src={"/icons/suits/diamonds.svg"} />
));

DiamondsIcon.displayName = "DiamondsIcon";

export { DiamondsIcon };
