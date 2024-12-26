import s from "./GameContainer.module.css";
import { GameContext } from "../../utils/context/GameContext";
import { Game } from "durak-engine/src/engine/game";
import { usePlayerUserName } from "@/modules/game/utils/hooks/usePlayerUserName.ts";
import { useCallback, useMemo, useState } from "react";
import { CardsField } from "../CardsField/CardsField";
import { TopGamePanel } from "@/modules/game/components/TopGamePanel/TopGamePanel.tsx";
import { BottomGamePanel } from "@/modules/game/components/BottomGamePanel/BottomGamePanel.tsx";
import { ErrorBoundary } from "../ErrorBoundary/ErrorBoundary";

const GameContainer = () => {
  const username = usePlayerUserName();

  const botNames = ["bot1", "bot2"];

  /* TEMP SOLUTION JUST TO CONTROL RERENDER */
  const [game, setGame] = useState<Game>(new Game([username, ...botNames], null));

  const updateGame = useCallback(() => {
    setGame((prevState) => {
      console.log("UPDATE GAME");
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
    <ErrorBoundary>
      <GameContext.Provider value={gameState}>
        <div className={s.gameContainer}>
          <TopGamePanel />

          <CardsField />

          <BottomGamePanel />
        </div>
      </GameContext.Provider>
    </ErrorBoundary>
  );
};

export {
  GameContainer,
};
