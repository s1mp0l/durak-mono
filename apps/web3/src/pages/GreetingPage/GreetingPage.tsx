import { memo } from "react";
import { FixedLayout } from "@telegram-apps/telegram-ui";
import s from "./GreetingPage.module.css";

const GreetingPage = memo(() => (
  <FixedLayout vertical={"top"} className={s.container}>
    <div className={s.image} />
  </FixedLayout>
));
GreetingPage.displayName = "GreetingPage";

export { GreetingPage };
