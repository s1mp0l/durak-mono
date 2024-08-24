import { memo } from "react";
import cardBack from "../../../../shared/icons/cards/back.svg";

interface IPlayingCardProps {
  cardString: string;
  isBackSide?: boolean;
}

const getCardImage = (cardString: string) =>
  `src/shared/icons/cards/${cardString}.svg`;

const PlayingCard = memo<IPlayingCardProps>(({
  cardString,
  isBackSide,
}) => {
  const cardImage = isBackSide ? cardBack : getCardImage(cardString);

  return (
    <img src={cardImage} alt={cardString} />
  );
});
PlayingCard.displayName = "PlayingCard";

export { PlayingCard };
