import CardsField from "@/modules/game/components/CardsField/CardsField.tsx";
import s from "./GameContainer.module.css";
import { GameContext } from "../../utils/context/GameContext";
import { Game } from "@durachok/engine";
import { usePlayerUserName } from "@/modules/game/utils/hooks/usePlayerUserName.ts";
import { useCallback, useMemo, useState } from "react";

const GameContainer = () => {
  const username = usePlayerUserName();

  /* TEMP SOLUTION JUST TO CONTROL RERENDER */
  const [game, setGame] = useState<Game>(new Game([username, "bot1", "bot2"], null));
  const updateGame = useCallback(() => {
    setGame((prevState) => {
      const oldSerialized = prevState.serialize();

      return Game.fromState(
        oldSerialized.state, oldSerialized.history,
      );
    });
  }, [setGame]);

  const gameState = useMemo(() => ({
    game,
    updateGame,
  }), [game, updateGame]);
  /* --- */

  return (
    <GameContext.Provider value={gameState}>
      <div className={s.gameContainer}>
        <CardsField />
      </div>
    </GameContext.Provider>
  );
};

export default GameContainer;
