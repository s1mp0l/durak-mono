import { memo } from "react";
import { OpponentHand } from "@/modules/game/components/Opponents/OpponentHand/OpponentHand.tsx";
import s from "./OpponentContainer.module.css";
import { Player } from "@durachok/transport/dist/schemas/game";
import { clsx } from "clsx";

interface IOpponentContainerProps {
  player: Player;
  isAttacking?: boolean;
  isDefending?: boolean;
}

const OpponentContainer = memo<IOpponentContainerProps>(({
  player,
  isAttacking,
  isDefending,
}) => (
  <div className={s.opponentContainer}>
    <div className={clsx(s.opponentButton, isAttacking && s.attacking, isDefending && s.defending)}>
      <div className={s.playerName}>
        {player.name}
      </div>
    </div>

    <OpponentHand cards={player.deck} />
  </div>
));
OpponentContainer.displayName = "OpponentContainer";

export {
  OpponentContainer,
};
