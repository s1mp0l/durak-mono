import { memo } from "react";
import { GameContainer } from "@/modules/game/components/GameContainer/GameContainer.tsx";

const GamePage = memo(() => (
  <div>
    <GameContainer />
  </div>
));
GamePage.displayName = "GreetingPage";

export { GamePage };
