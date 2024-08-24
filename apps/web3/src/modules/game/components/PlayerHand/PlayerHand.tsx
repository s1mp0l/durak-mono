import { memo } from "react";
import { PlayingCard } from "@/modules/game/components/PlayingCard/PlayingCard.tsx";
import { FixedLayout } from "@telegram-apps/telegram-ui";
import s from "./PlayerHand.module.css";

interface IPlayerHandProps {
  cards: string[];
}

const PlayerHand = memo<IPlayerHandProps>(({
  cards,
}) => (
  <FixedLayout vertical={"bottom"} className={s.playerHand}>
    {
      cards.map((cardString) => (
        <PlayingCard
          isBackSide
          key={cardString}
          cardString={cardString}
        />
      ))
    }
  </FixedLayout>
));
PlayerHand.displayName = "PlayerHand";

export { PlayerHand };
