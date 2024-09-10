import { memo } from "react";
import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import s from "./TableTop.module.css";
import { TableTopCard } from "@/modules/game/components/Cards/TableTopCard/TableTopCard.tsx";
import { TABLE_TOP_CONTAINER_ID } from "@/modules/game/utils/lib/constants.ts";

const TableTop = memo(() => {
  const { game } = useGame();
  const tableTopCards = game.getTableTopDeck();
  console.log(tableTopCards);

  return (
    <div className={s.tableTopGrid} id={TABLE_TOP_CONTAINER_ID}>
      {tableTopCards.map((c) => <TableTopCard key={`tabletopCard-${c}`} cardString={c} />)}
    </div>
  );
});
TableTop.displayName = "TableTop";

export { TableTop };
