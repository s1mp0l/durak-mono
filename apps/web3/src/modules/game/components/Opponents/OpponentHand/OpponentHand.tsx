import { memo } from "react";
import s from "./OpponentHand.module.scss";
import { StaticBackCard } from "@/modules/game/components/Cards/StaticBackCard/StaticBackCard.tsx";

interface OpponentHandProps {
  cards: string[];
}

const OpponentHand = memo<OpponentHandProps>(({
  cards,
}) => (
  <div>
    {
      cards.map((c) =>
        <StaticBackCard key={c} className={s.opponentHandCard} />,
      )
    }
  </div>
));
OpponentHand.displayName = "OpponentHand";

export {
  OpponentHand,
};
