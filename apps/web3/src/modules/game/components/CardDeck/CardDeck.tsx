import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import { PlayingCard } from "@/modules/game/components/Cards/PlayingCard/PlayingCard.tsx";
import s from "./CardDeck.module.css";

const CardDeck = () => {
  const { game } = useGame();
  // Slice as last card is same as trump
  const deck = game.deck.slice(0, -1);
  console.log(deck);
  const trump = game.trump;

  return (
    <>
      <PlayingCard
        className={s.trumpCard}
        cardString={`${trump.card.toUpperCase()}`}
      />

      {
        deck.map((it) => (
          <PlayingCard
            className={s.deckCard}
            key={`deckCard-${it}`}
            cardString={it}
            isBackSide
          />
        ))
      }
    </>
  );
};

export default CardDeck;
