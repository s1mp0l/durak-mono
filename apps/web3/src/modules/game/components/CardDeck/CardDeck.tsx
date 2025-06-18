import { useGameContext } from "@/modules/game/providers/GameContext.tsx";
import { PlayingCard } from "@/modules/game/components/Cards/PlayingCard/PlayingCard.tsx";
import s from "./CardDeck.module.css";
import { StaticBackCard } from "@/modules/game/components/Cards/StaticBackCard/StaticBackCard.tsx";

const CardDeck = () => {
  const { gameService } = useGameContext();

  const game = gameService?.getGame();

  if (!game) {
    return null;
  }
  // Slice as last card is same as trump
  const deck = game.deck.slice(0, -1);
  const trump = game.deck.at(-1);

  if (!trump) {
    return null;
  }

  const length = deck.length;

  return (
    <>
      <PlayingCard
        className={s.trumpCard}
        cardString={trump}
      />

      {
        length
          ? (
            <>
              <div className={s.counter}>
                {length}
              </div>

              <StaticBackCard
                className={s.deckCard}
              />
            </>
          ) : null
      }
    </>
  );
};

export {
  CardDeck,
};
