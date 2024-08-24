import { memo } from "react";
import { FixedLayout, Image } from "@telegram-apps/telegram-ui";
import greetImage from "../../../assets/greeting.png";

const GreetingPage = memo(() => (
  <FixedLayout vertical={"top"} height={100} style={{}}>
    <Image src={greetImage} size={96} />
  </FixedLayout>
));
GreetingPage.displayName = "GreetingPage";

export { GreetingPage };
