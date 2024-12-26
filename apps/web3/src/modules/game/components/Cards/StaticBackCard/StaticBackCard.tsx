import { memo } from "react";
import { clsx } from "clsx";
import s from "@/modules/game/components/Cards/PlayingCard/PlayingCard.module.css";
import { IWithClassname } from "durak-enginetypes/IWithClassname.ts";

const cardBackSrc = "/icons/cards/back.svg";

const StaticBackCard = memo<IWithClassname & { style?: React.CSSProperties }>(({
  className,
  style,
}) => (
  <img
    className={clsx(s.playingCard, className)}
    style={style}
    src={cardBackSrc}
    alt={"Hidden Card"}
  />
));
StaticBackCard.displayName = "StaticBackCard";

export {
  StaticBackCard,
};
