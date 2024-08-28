import { memo } from "react";
import s from "./PlayingCard.module.css";
import { clsx } from "clsx";
import { IWithClassname } from "@/shared/utils/types/IWithClassname.ts";

interface IPlayingCardProps extends IWithClassname {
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
  className,
}) => {
  const cardBackSrc = "/icons/cards/back.svg";
  const cardImageSrc = isBackSide ? cardBackSrc : getCardImageSrc(cardString);

  const isCurrent = selectedCardId === cardString;

  return (
    <img
      id={cardString}
      className={clsx(s.playingCard, isCurrent && s.selected, className)}
      src={cardImageSrc}
      alt={cardString}
    />
  );
});
PlayingCard.displayName = "PlayingCard";

export { PlayingCard };
