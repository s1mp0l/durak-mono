import { memo } from "react";
import { OpponentHand } from "@/modules/game/components/Opponents/OpponentHand/OpponentHand.tsx";
import s from "./OpponentContainer.module.css";
import { Player } from "@durachok/transport/dist/schemas/game";

interface IOpponentContainerProps {
  player: Player;
}

const OpponentContainer = memo<IOpponentContainerProps>(({
  player,
}) => (
  <div className={s.opponentContainer}>
    <div className={s.opponentButton}>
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
