import { memo, type TouchEventHandler, useRef, useState } from "react";
import { PlayingCard } from "@/modules/game/components/PlayingCard/PlayingCard.tsx";
import s from "./PlayerHand.module.scss";
import { throttle } from "@telegram-apps/telegram-ui/dist/helpers/fuctions";

interface IPlayerHandProps {
  cards: string[];
}

const PlayerHand = memo<IPlayerHandProps>(({
  cards,
}) => {
  const selectedCardRef =
    useRef<Element | null>(null);
  const selectedCardId = selectedCardRef.current?.id;

  const playerHandElementRef =
    useRef<HTMLDivElement | null>(null);

  const [selectedCardInitialPos, setSelectedCardInitialPos] =
    useState<DOMRect | null>(null);

  const handleTouchStart: TouchEventHandler<HTMLImageElement> = (e) => {
    const touch = e.touches[0];
    checkIfNewCardSelected(touch.clientX, touch.clientY);
  };

  const handleTouchMove: TouchEventHandler<HTMLImageElement> = throttle((e) => {
    const touch = e.touches[0];
    handleCardMove(touch.clientX, touch.clientY);
  }, 20);

  const handleTouchEnd: TouchEventHandler<HTMLImageElement> = () => {
    const cardElement = (selectedCardRef.current as HTMLElement);
    cardElement.style.transform = "";
    cardElement.classList.remove(s.moving);
    selectedCardRef.current = null;
    setSelectedCardInitialPos(null);
  };

  const handleCardSelect = (cardElement: Element) => {
    selectedCardRef.current = cardElement;
    setSelectedCardInitialPos(cardElement.getBoundingClientRect());
  };

  const checkIfNewCardSelected = (x: number, y: number) => {
    const newCard = document.elementFromPoint(x, y);
    if (
      newCard &&
      newCard.tagName === "IMG" && // TODO THIS SHOULD BE REAL CHECK THAT IT IS CARD
      checkIfTouchWithinHand(x, y) &&
      newCard !== selectedCardRef.current
    ) {
      handleCardSelect(newCard);
    }
  };

  const checkIfTouchWithinHand = (_: number, y: number): boolean =>
    !!playerHandElementRef.current &&
    y >= playerHandElementRef.current.getBoundingClientRect().top &&
    y <= playerHandElementRef.current.getBoundingClientRect().bottom;

  const handleCardMove = (x: number, y: number) => {
    checkIfNewCardSelected(x, y);

    if (!selectedCardRef.current || !selectedCardInitialPos) {
      return;
    }

    if (
      !checkIfTouchWithinHand(x, y) &&
      selectedCardRef.current &&
      !!selectedCardInitialPos
    ) {
      const offsetX = selectedCardInitialPos.width / 2;
      const offsetY = selectedCardInitialPos.height / 2;

      const dx = x - selectedCardInitialPos.x - offsetX;
      const dy = y - selectedCardInitialPos.y - offsetY;

      const cardElement = (selectedCardRef.current as HTMLElement);
      cardElement.style.transform = `translate(${dx}px, ${dy}px)`;
      cardElement.classList.add(s.moving);
    }
  };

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
            key={cardString}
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
