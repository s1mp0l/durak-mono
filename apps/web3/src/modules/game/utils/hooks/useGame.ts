import { useContext } from "react";
import { GameContext } from "@/modules/game/utils/context/GameContext.tsx";

/* TODO TEMP SOLUTION TO CONTROL RERENDER */
const useGame = () => {
  const { game, updateGame } = useContext(GameContext);
  if (!game) {
    throw new Error("Game Context is empty, something went wrong");
  }

  return { game, updateGame };
};

export {
  useGame,
};
