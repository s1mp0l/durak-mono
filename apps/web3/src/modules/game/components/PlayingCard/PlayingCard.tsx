import { memo, TouchEventHandler, useRef } from "react";
import s from "./PlayingCard.module.scss";
import { TCardMoveHandler, TCardSelectHandler } from "@/modules/game/components/PlayerHand/PlayerHand.tsx";
import { clsx } from "clsx";

interface IPlayingCardProps {
  cardString: string;
  isBackSide?: boolean;
  selectedCard: string | null;
  onCardSelect: TCardSelectHandler;
  onCardMove: TCardMoveHandler;
}

const getCardImageSrc = (cardString: string) =>
  `/icons/cards/${cardString}.svg`;

const PlayingCard = memo<IPlayingCardProps>(({
  cardString,
  isBackSide,
  selectedCard,
  onCardSelect,
  onCardMove,
}) => {
  const cardRef = useRef(null);
  const cardBackSrc = "/icons/cards/${cardString}.svg";
  const cardImageSrc = isBackSide ? cardBackSrc : getCardImageSrc(cardString);

  const handleTouchStart: TouchEventHandler<HTMLImageElement> = (e) => {
    const touch = e.touches[0];
    onCardSelect(cardString, touch.clientX, touch.clientY, cardRef.current);
  };

  const handleTouchMove: TouchEventHandler<HTMLImageElement> = (e) => {
    const touch = e.touches[0];
    onCardMove(touch.clientX, touch.clientY);
  };

  const isCurrent = selectedCard === cardString;

  return (
    <img
      id={cardString}
      ref={cardRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      className={clsx(s.playingCard, isCurrent && s.selected)}
      src={cardImageSrc}
      alt={cardString}
    />
  );
});
PlayingCard.displayName = "PlayingCard";

export { PlayingCard };
