import { createContext, useContext } from "react";
import { GameService } from "../services/GameService.ts";

interface IGameContext {
  gameService: GameService | null;
  lobbyPin?: string;
}

const initialGameContext: IGameContext = {
  gameService: null,
  lobbyPin: undefined,
};

const GameContext = createContext<IGameContext>(initialGameContext);

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGameContext must be used within a GameProvider");
  }

  return context;
};

export { GameContext, type IGameContext };
