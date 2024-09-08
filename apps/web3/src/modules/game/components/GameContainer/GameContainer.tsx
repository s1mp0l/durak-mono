import CardsField from "@/modules/game/components/CardsField/CardsField.tsx";
import s from "./GameContainer.module.css";
import { GameContext } from "../../utils/context/GameContext";
import { Game } from "@durachok/engine";

const GameContainer = () => {
  const game = new Game(["player1", "bot1", "bot2"], null);

  return (
    <GameContext.Provider value={game}>
      <div className={s.gameContainer}>
        <CardsField />
      </div>
    </GameContext.Provider>
  );
};

export default GameContainer;
