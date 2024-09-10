import { memo } from "react";
import { clsx } from "clsx";
import s from "@/modules/game/components/Cards/PlayingCard/PlayingCard.module.css";
import { IWithClassname } from "@/shared/utils/types/IWithClassname.ts";

const cardBackSrc = "/icons/cards/back.svg";

const StaticBackCard = memo<IWithClassname>(({
  className,
}) => (
  <img
    className={clsx(s.playingCard, className)}
    src={cardBackSrc}
    alt={"Hidden Card"}
  />
));
StaticBackCard.displayName = "StaticBackCard";

export {
  StaticBackCard,
};
