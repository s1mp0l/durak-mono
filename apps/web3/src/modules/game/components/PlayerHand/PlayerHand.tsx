import { memo, useState } from "react";
import { PlayingCard } from "@/modules/game/components/PlayingCard/PlayingCard.tsx";
import { FixedLayout } from "@telegram-apps/telegram-ui";
import s from "./PlayerHand.module.css";

interface IPlayerHandProps {
  cards: string[];
}

export type TCardSelectHandler = (_id: string, _x: number, _y: number, _cardElement: HTMLElement | null) => void;
export type TCardMoveHandler = (_x: number, _y: number) => void;

const PlayerHand = memo<IPlayerHandProps>(({
  cards,
}) => {
  const [selectedCard, setSelectedCard] =
    useState<string | null>(null);
  const [, setInitialTouch] =
    useState({ x: 0, y: 0 });
  const [initialCardBounds, setInitialCardBounds] =
    useState<DOMRect | null>(null);

  const handleCardSelect: TCardSelectHandler = (id, x, y, cardElement) => {
    if (!cardElement) {
      return;
    }
    setSelectedCard(id);
    setInitialTouch({ x, y });
    setInitialCardBounds(cardElement.getBoundingClientRect());
  };

  const handleCardMove: TCardMoveHandler = (x, y) => {
    if (!selectedCard || !initialCardBounds) {
      return;
    }

    const newCard = document.elementFromPoint(x, y);
    if (newCard) {
      setSelectedCard(newCard.id);
    }

    // Check if touch is still within the bounds of cards
    const isTouchWithinCard =
      // x >= initialCardBounds.left &&
      // x <= initialCardBounds.right &&
      y >= initialCardBounds.top &&
      y <= initialCardBounds.bottom;

    if (!isTouchWithinCard) {
      // Handle touch moving outside the card, if needed
      setSelectedCard(null);
    }
  };

  return (
    <FixedLayout vertical={"bottom"} className={s.playerHand}>
      {
        cards.map((cardString) => (
          <PlayingCard
            key={cardString}
            cardString={cardString}
            selectedCard={selectedCard}
            onCardSelect={handleCardSelect}
            onCardMove={handleCardMove}
          />
        ))
      }
    </FixedLayout>
  );
});
PlayerHand.displayName = "PlayerHand";

export { PlayerHand };
