import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import { PlayerHand } from "@/modules/game/components/PlayerHand/PlayerHand.tsx";
import CardDeck from "@/modules/game/components/CardDeck/CardDeck.tsx";
import s from "./CardsField.module.css";
import { OpponentContainer } from "@/modules/game/components/OpponentContainer/OpponentContainer.tsx";

const CardsField = () => {
  const game = useGame();
  const playerName = "player1";
  const player = game.getPlayer(playerName);

  const opponents = Array.from(game.players.values())
    .filter((p) => p.name !== playerName);

  return (
    <div className={s.cardsField}>
      <div className={s.opponents}>
        {
          opponents.map((p) =>
            <OpponentContainer key={p.name} player={p} />,
          )
        }
      </div>

      <CardDeck />

      <PlayerHand cards={player.deck} />
    </div>
  );
};

export default CardsField;
