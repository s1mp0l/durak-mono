import { memo, useEffect } from "react";
import { useParams } from "react-router-dom";
import { GameContainer } from "@/modules/game/components/GameContainer/GameContainer.tsx";
import { useGame } from "@/modules/game/context/GameContext";

const GamePage = memo(() => {
  const { pin } = useParams<{ pin: string }>();
  const { connect, isConnected, isConnecting } = useGame();

  useEffect(() => {
    if (pin && !isConnected && !isConnecting) {
      connect(pin);
    }
  }, [pin, connect, isConnected, isConnecting]);

  if (isConnecting) {
    return <div>Connecting to game...</div>;
  }

  if (!isConnected) {
    return <div>Waiting for connection...</div>;
  }

  return (
    <div>
      <GameContainer />
    </div>
  );
});

GamePage.displayName = "GamePage";

export { GamePage };
