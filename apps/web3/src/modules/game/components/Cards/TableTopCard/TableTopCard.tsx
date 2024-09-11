import { memo } from "react";
import { getCardImageSrc } from "@/modules/game/components/Cards/utils.ts";
import { clsx } from "clsx";
import s from "./TableTopCard.module.css";
import { IWithClassname } from "@/shared/utils/types/IWithClassname.ts";

interface ITableTopCardProps extends IWithClassname {
  cardString: string;
  isCover?: boolean;
}

const TableTopCard = memo<ITableTopCardProps>(({
  cardString,
  className,
  isCover,
}) => {
  const cardImageSrc = getCardImageSrc(cardString);

  return (
    <img
      id={cardString}
      className={clsx(s.tableTopCard, isCover && s.tableTopCoverCard, className)}
      src={cardImageSrc}
      alt={cardString}
    />
  );
});
TableTopCard.displayName = "TableTopCard";

export { TableTopCard };
