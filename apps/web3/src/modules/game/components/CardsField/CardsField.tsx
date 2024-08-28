import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import { PlayerHand } from "@/modules/game/components/PlayerHand/PlayerHand.tsx";
import CardDeck from "@/modules/game/components/CardDeck/CardDeck.tsx";
import s from "./CardsField.module.css";

const CardsField = () => {
  const game = useGame();
  const playerName = game.getAttackingPlayerName();
  const player = game.getPlayer(playerName);

  return (
    <div className={s.cardsField}>
      <CardDeck />

      <PlayerHand cards={player.deck} />
    </div>
  );
};

export default CardsField;
