import { useGameContext } from "@/modules/game/providers/GameContext.tsx";
import { PlayerHand } from "@/modules/game/components/PlayerHand/PlayerHand.tsx";
import s from "./CardsField.module.css";
import { OpponentContainer } from "@/modules/game/components/Opponents/OpponentContainer/OpponentContainer.tsx";
import { useTelegramInitUserData } from "@/shared/hooks/useTelegramInitData.ts";
import { TableTop } from "@/modules/game/components/TableTop/TableTop.tsx";
import { BeatenDeck } from "@/modules/game/components/BeatenDeck/BeatenDeck.tsx";
import { CardDeck } from "@/modules/game/components/CardDeck/CardDeck.tsx";

const CardsField = () => {
  const { gameService } = useGameContext();
  const { username } = useTelegramInitUserData();

  const game = gameService?.getGame();

  if (!game) {
    return null;
  }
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
