import s from "./GameContainer.module.css";
import { CardsField } from "../CardsField/CardsField";
import { TopGamePanel } from "@/modules/game/components/TopGamePanel/TopGamePanel.tsx";
import { BottomGamePanel } from "@/modules/game/components/BottomGamePanel/BottomGamePanel.tsx";
import { GameErrorBoundary } from "../ErrorBoundary/GameErrorBoundary.tsx";

const GameContainer = () => {
  return (
    <GameErrorBoundary>
      <div className={s.gameContainer}>
        <TopGamePanel />

        <CardsField />

        <BottomGamePanel />
      </div>
    </GameErrorBoundary>
  );
};

export {
  GameContainer,
};
