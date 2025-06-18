import { memo } from "react";
import { useGameContext } from "@/modules/game/providers/GameContext.tsx";
import s from "./TableTop.module.css";
import { TableTopCard } from "@/modules/game/components/Cards/TableTopCard/TableTopCard.tsx";
import { TABLE_TOP_CONTAINER_ID } from "@/modules/game/utils/lib/constants.ts";

const TableTop = memo(() => {
  const { gameService } = useGameContext();

  const game = gameService?.getGame();

  if (!game) {
    return null;
  }
  const tableTopCardsMap = game.tableTop;
  const attackingCards = Array.from(tableTopCardsMap.keys());
  const coverCards = Array.from(tableTopCardsMap.values());

  return (
    <div className={s.tableTopContainer} id={TABLE_TOP_CONTAINER_ID}>
      <div className={s.tableTopGrid}>
        {
          attackingCards.map((c) => (
            <TableTopCard
              key={`tabletopCard-${c}`}
              cardString={c}
            />
          ))
        }
      </div>

      <div className={s.tableTopGrid}>
        {
          coverCards.map((c) =>
            c ? (
              <TableTopCard
                key={`tabletopCard-${c}`}
                cardString={c}
                isCover={true}
              />
            )
              : null,
          )
        }
      </div>
    </div>
  );
});
TableTop.displayName = "TableTop";

export { TableTop };
