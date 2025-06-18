import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import { PlayerHand } from "@/modules/game/components/PlayerHand/PlayerHand.tsx";
import s from "./CardsField.module.css";
import { OpponentContainer } from "@/modules/game/components/Opponents/OpponentContainer/OpponentContainer.tsx";
import { usePlayerUserName } from "@/modules/game/utils/hooks/usePlayerUserName.ts";
import { TableTop } from "@/modules/game/components/TableTop/TableTop.tsx";
import { BeatenDeck } from "@/modules/game/components/BeatenDeck/BeatenDeck.tsx";
import { CardDeck } from "@/modules/game/components/CardDeck/CardDeck.tsx";

const CardsField = () => {
  const { game } = useGame();
  const { username } = useTelegramInitUserData();
  const player = game.getPlayer(username);

  const opponentsNames = Array.from(game.players.keys())
    .filter((name) => name !== username);

  return (
    <div className={s.cardsField}>
      <div className={s.opponents}>
        {
          opponentsNames.map((playerName) => (
            <OpponentContainer
              key={`opponent-${playerName}`}
              playerName={playerName}
            />
          ),
          )
        }
      </div>

      <TableTop />

      <CardDeck />

      <BeatenDeck />

      <PlayerHand cards={player.deck} />
    </div>
  );
};

export {
  CardsField,
};
