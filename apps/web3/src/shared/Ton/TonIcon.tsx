import { memo } from "react";
import { Image } from "@telegram-apps/telegram-ui";
import tonSvg from "../../../public/icons/ton.svg";

const TonIcon = memo(() => (
  <Image src={tonSvg} style={{ backgroundColor: "#007AFF" }} />
));

TonIcon.displayName = "TonIcon";

export { TonIcon };
