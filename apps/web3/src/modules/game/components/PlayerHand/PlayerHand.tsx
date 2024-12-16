import { memo, useMemo } from "react";
import { PlayingCard } from "@/modules/game/components/Cards/PlayingCard/PlayingCard.tsx";
import s from "./PlayerHand.module.scss";
import { useCardDragging } from "@/modules/game/utils/hooks/useCardDragging.ts";
import { CSSProperties } from "react";

interface IPlayerHandProps {
  cards: string[];
}

const PlayerHand = memo<IPlayerHandProps>(({
  cards,
}) => {
  const {
    selectedCardRef,
    playerHandElementRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useCardDragging();

  const selectedCardId = selectedCardRef.current?.id;

  const cardStyles = useMemo(() => {
    const totalCards = cards.length;
    const spreadAngle = 90;
    
    const startingAngle = -spreadAngle / 2;
    
    const angleStep = totalCards > 1 ? spreadAngle / (totalCards - 1) : 0;
    
    return cards.map((_, index) => {
      const style = {
        left: `${(80 * (index + 1)) / totalCards}%`,
        '--cardRotate': `${startingAngle + (angleStep * index)}deg`,
      } as CSSProperties;
      
      return style;
    });
  }, [cards.length]);

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className={s.playerHand}
      ref={playerHandElementRef}
    >
      {
        cards.map((cardString, index) => (
          <PlayingCard
            className={s.playerCard}
            key={`playingCard-${cardString}`}
            cardString={cardString}
            selectedCardId={selectedCardId}
            style={cardStyles[index]}
          />
        ))
      }
    </div>
  );
});
PlayerHand.displayName = "PlayerHand";

export { PlayerHand };
