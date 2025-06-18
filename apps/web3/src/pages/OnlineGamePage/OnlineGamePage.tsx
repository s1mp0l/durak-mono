import { memo } from "react";
import { useParams } from "react-router-dom";
import { GameContainer } from "@/modules/game/components/GameContainer/GameContainer.tsx";
import { GameProvider } from "@/modules/game/providers/GameProvider.tsx";
import { useWebSocketConnection } from "@/shared/hooks/useWebSocketConnection";

const OnlineGamePage = memo(() => {
  const { pin } = useParams<{ pin: string }>();

  useWebSocketConnection();

  return (
    <GameProvider mode={"online"} lobbyPin={pin}>
      <GameContainer />
    </GameProvider>
  );
});

OnlineGamePage.displayName = "OnlineGamePage";

export { OnlineGamePage };
