import { memo } from "react";
import { OpponentHand } from "@/modules/game/components/Opponents/OpponentHand/OpponentHand.tsx";
import s from "./OpponentContainer.module.css";
import { clsx } from "clsx";
import { useGameContext } from "@/modules/game/providers/GameContext.tsx";

interface IOpponentContainerProps {
  playerName: string;
}

const OpponentContainer = memo<IOpponentContainerProps>(({
  playerName,
}) => {
  const { gameService } = useGameContext();

  const game = gameService?.getGame();

  if (!game) {
    return null;
  }
  const player = game.getPlayer(playerName);
  const isAttacking = player.action === "attack";
  const isDefending = player.action === "defend";

  // console.log(`Deck ${playerName}: ${player.deck.length}: ${player.deck}`);

  return (
    <div className={s.opponentContainer}>
      <div className={clsx(s.opponentButton, isAttacking && s.attacking, isDefending && s.defending)}>
        <div className={s.playerName}>
          {player.name}
        </div>
      </div>

      <OpponentHand cardsLength={player.deck.length} />
    </div>
  );
});
OpponentContainer.displayName = "OpponentContainer";

export {
  OpponentContainer,
};
