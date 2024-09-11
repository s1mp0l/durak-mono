import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import { PlayerHand } from "@/modules/game/components/PlayerHand/PlayerHand.tsx";
import CardDeck from "@/modules/game/components/CardDeck/CardDeck.tsx";
import s from "./CardsField.module.css";
import { OpponentContainer } from "@/modules/game/components/Opponents/OpponentContainer/OpponentContainer.tsx";
import { usePlayerUserName } from "@/modules/game/utils/hooks/usePlayerUserName.ts";
import { TableTop } from "@/modules/game/components/TableTop/TableTop.tsx";

const CardsField = () => {
  const { game } = useGame();
  const username = usePlayerUserName();
  const player = game.getPlayer(username);
  const attackingPlayer = game.getAttackingPlayerName();
  const defendingPlayer = game.getDefendingPlayerName();

  const opponents = Array.from(game.players.values())
    .filter((p) => p.name !== username);

  return (
    <div className={s.cardsField}>
      <div className={s.opponents}>
        {
          opponents.map((p) => (
            <OpponentContainer
              key={p.name}
              player={p}
              isAttacking={p.name === attackingPlayer}
              isDefending={p.name === defendingPlayer}
            />
          ),
          )
        }
      </div>

      <TableTop />

      <CardDeck />

      <PlayerHand cards={player.deck} />
    </div>
  );
};

export default CardsField;
