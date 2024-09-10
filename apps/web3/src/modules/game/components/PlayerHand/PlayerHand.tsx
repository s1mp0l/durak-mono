import { memo } from "react";
import { PlayingCard } from "@/modules/game/components/Cards/PlayingCard/PlayingCard.tsx";
import s from "./PlayerHand.module.scss";
import { useCardDragging } from "@/modules/game/utils/hooks/useCardDragging.ts";

interface IPlayerHandProps {
  cards: string[];
}

const PlayerHand = memo<IPlayerHandProps>(({
  cards,
}) => {
  const {
    selectedCardRef,
    playerHandElementRef,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  } = useCardDragging();

  const selectedCardId = selectedCardRef.current?.id;

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={s.playerHand}
      ref={playerHandElementRef}
    >
      {
        cards.map((cardString) => (
          <PlayingCard
            className={s.playerCard}
            key={`playingCard-${cardString}`}
            cardString={cardString}
            selectedCardId={selectedCardId}
          />
        ))
      }
    </div>
  );
});
PlayerHand.displayName = "PlayerHand";

export { PlayerHand };
