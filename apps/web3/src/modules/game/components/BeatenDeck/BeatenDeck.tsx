import { memo } from "react";
import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import { range } from "@telegram-apps/telegram-ui/dist/helpers/array";
import { StaticBackCard } from "@/modules/game/components/Cards/StaticBackCard/StaticBackCard.tsx";
import s from "./BeatenDeck.module.scss";

const initialDeckSize = 52; // TODO NEED TO TAKE FROM GAME SETTINGS

const BeatenDeck = memo(() => {
  const { game } = useGame();
  const deckSize = game.deck.length;
  const playerCards = Array.from(game.players.values())
    .reduce((counter, p) =>
      counter + p.deck.length,
    0);
  const tableTopSize = game.getTableTopDeck().length;

  const beatenDeckSize = initialDeckSize - deckSize - playerCards - tableTopSize;

  // console.log(initialDeckSize, deckSize, playerCards, tableTopSize);

  return beatenDeckSize > 0 ? (
    <div className={s.beatenDeck}>
      {
        range(0, beatenDeckSize - 1).map((i) =>
          <StaticBackCard className={s.beatenDeckCard} key={`beatenDeckCard-${i}`} />,
        )
      }
    </div>
  ) : null;
});
BeatenDeck.displayName = "BeatenDeck";

export { BeatenDeck };
