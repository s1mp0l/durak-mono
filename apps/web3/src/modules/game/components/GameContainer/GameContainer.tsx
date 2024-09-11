import CardsField from "@/modules/game/components/CardsField/CardsField.tsx";
import s from "./GameContainer.module.css";
import { GameContext } from "../../utils/context/GameContext";
import { Game } from "@durachok/engine";
import { usePlayerUserName } from "@/modules/game/utils/hooks/usePlayerUserName.ts";
import { useCallback, useMemo, useState } from "react";
import { useMakeBotMoves } from "@/modules/game/utils/hooks/useBots.ts";

const GameContainer = () => {
  const username = usePlayerUserName();

  const botNames = ["bot1", "bot2"];

  /* TEMP SOLUTION JUST TO CONTROL RERENDER */
  const [game, setGame] = useState<Game>(new Game([username, ...botNames], null));
  const makeBotMoves = useMakeBotMoves();

  const updateGame = useCallback(() => {
    setGame((prevState) => {
      makeBotMoves(botNames, prevState);
      const oldSerialized = prevState.serialize();

      return Game.fromState(
        oldSerialized.state, oldSerialized.history,
      );
    });
  }, [game, setGame]);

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
