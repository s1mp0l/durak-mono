import { memo, useMemo } from "react";
import s from "./OpponentHand.module.scss";
import { StaticBackCard } from "@/modules/game/components/Cards/StaticBackCard/StaticBackCard.tsx";
import { range } from "@telegram-apps/telegram-ui/dist/helpers/array";
import { CSSProperties } from "react";

interface OpponentHandProps {
  cardsLength: number;
}

const OpponentHand = memo<OpponentHandProps>(({
  cardsLength,
}) => {
  const cardStyles = useMemo(() => {
    const totalCards = cardsLength;
    const spreadAngle = 80;
    
    const startingAngle = -spreadAngle / 2;
    
    const angleStep = totalCards > 1 ? spreadAngle / (totalCards - 1) : 0;
    
    return range(0, cardsLength).map((_, index) => {
      const style = {
        left: `${(80 * (index + 1)) / totalCards}%`,
        '--cardRotate': `${startingAngle + (angleStep * index)}deg`,
      } as CSSProperties;
      
      return style;
    });
  }, [cardsLength]);

  return (
    <div className={s.opponentHand}>
      {
        range(0, cardsLength).map((index) => (
          <StaticBackCard 
            key={index} 
            className={s.opponentHandCard}
            style={cardStyles[index]}
          />
        ))
      }
    </div>
  );
});
OpponentHand.displayName = "OpponentHand";

export {
  OpponentHand,
};
