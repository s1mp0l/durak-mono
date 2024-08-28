import { useContext } from "react";
import { GameContext } from "@/modules/game/utils/context/GameContext.tsx";

const useGame = () => {
  const game = useContext(GameContext);
  if (!game) {
    throw new Error("Game Context is empty, something went wrong");
  }

  return game;
};

export {
  useGame,
};
