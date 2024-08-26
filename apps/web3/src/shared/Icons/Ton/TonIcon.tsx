import { memo } from "react";
import { Image } from "@telegram-apps/telegram-ui";

const TonIcon = memo(() => (
  <Image src={"/icons/ton.svg"} style={{ backgroundColor: "#007AFF" }} />
));

TonIcon.displayName = "TonIcon";

export { TonIcon };
