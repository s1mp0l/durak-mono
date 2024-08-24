import { memo } from "react";

interface IPlayingCardProps {
  cardString: string;
  isBackSide?: boolean;
}

const getCardImageSrc = (cardString: string) =>
  `/icons/cards/${cardString}.svg`;

const PlayingCard = memo<IPlayingCardProps>(({
  cardString,
  isBackSide,
}) => {
  const cardBackSrc = "/icons/cards/${cardString}.svg";

  const cardImageSrc = isBackSide ? cardBackSrc : getCardImageSrc(cardString);

  return (
    <img src={cardImageSrc} alt={cardString} />
  );
});
PlayingCard.displayName = "PlayingCard";

export { PlayingCard };
