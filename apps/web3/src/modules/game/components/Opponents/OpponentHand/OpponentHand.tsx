import { memo } from "react";
import s from "./OpponentHand.module.scss";
import { StaticBackCard } from "@/modules/game/components/Cards/StaticBackCard/StaticBackCard.tsx";
import { range } from "@telegram-apps/telegram-ui/dist/helpers/array";

interface OpponentHandProps {
  cardsLength: number;
}

const OpponentHand = memo<OpponentHandProps>(({
  cardsLength,
}) => (
  <div>
    {
      range(0, cardsLength).map((c) =>
        <StaticBackCard key={c} className={s.opponentHandCard} />,
      )
    }
  </div>
));
OpponentHand.displayName = "OpponentHand";

export {
  OpponentHand,
};
