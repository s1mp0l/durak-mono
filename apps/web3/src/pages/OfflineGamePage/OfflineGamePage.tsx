import { memo } from "react";
import { GameProvider } from "@/modules/game/providers/GameProvider";
import { GameContainer } from "@/modules/game/components/GameContainer/GameContainer.tsx";

/**
 * Page for offline game with bots
 * Provides a simple interface to play against AI opponents
 */
const OfflineGamePage = memo(() => (
  <GameProvider mode={"offline"}>
    <GameContainer />
  </GameProvider>
));

OfflineGamePage.displayName = "OfflineGamePage";

export { OfflineGamePage };
