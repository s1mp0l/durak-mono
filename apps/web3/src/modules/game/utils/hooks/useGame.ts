import { useGameContext } from "@/modules/game/providers/GameContext.tsx";

/**
 * Hook for accessing game state and operations
 * Uses the new service-based architecture
 */
const useGame = () => {
  const context = useGameContext();

  return {
    gameService: context.gameService,
    lobbyPin: context.lobbyPin,
  };
};

export {
  useGame,
};
