import { memo } from "react";
import s from "./PlayingCard.module.css";
import { clsx } from "clsx";
import { IWithClassname } from "@/shared/utils/types/IWithClassname.ts";
import { getCardImageSrc } from "@/modules/game/components/Cards/utils.ts";
import { CSSProperties } from "react";

interface IPlayingCardProps extends IWithClassname {
  cardString: string;
  isBackSide?: boolean;
  selectedCardId?: string;
  style?: CSSProperties;
}

const PlayingCard = memo<IPlayingCardProps>(({
  cardString,
  isBackSide,
  selectedCardId,
  className,
  style,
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
      style={style}
    />
  );
});
PlayingCard.displayName = "PlayingCard";

export { PlayingCard };
