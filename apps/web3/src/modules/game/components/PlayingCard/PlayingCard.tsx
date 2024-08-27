import { memo } from "react";
import s from "./PlayingCard.module.scss";
import { clsx } from "clsx";

interface IPlayingCardProps {
  cardString: string;
  isBackSide?: boolean;
  selectedCardId?: string;
}

const getCardImageSrc = (cardString: string) =>
  `/icons/cards/${cardString}.svg`;

const PlayingCard = memo<IPlayingCardProps>(({
  cardString,
  isBackSide,
  selectedCardId,
}) => {
  const cardBackSrc = "/icons/cards/${cardString}.svg";
  const cardImageSrc = isBackSide ? cardBackSrc : getCardImageSrc(cardString);

  const isCurrent = selectedCardId === cardString;

  return (
    <img
      id={cardString}
      className={clsx(s.playingCard, isCurrent && s.selected)}
      src={cardImageSrc}
      alt={cardString}
    />
  );
});
PlayingCard.displayName = "PlayingCard";

export { PlayingCard };
