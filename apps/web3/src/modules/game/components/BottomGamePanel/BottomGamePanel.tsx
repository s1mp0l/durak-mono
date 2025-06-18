import { memo } from "react";
import { useGameContext } from "@/modules/game/providers/GameContext.tsx";
import s from "./BottomGamePanel.module.css";
import { useTelegramInitUserData } from "@/shared/hooks/useTelegramInitData.ts";

const BottomGamePanel = memo(() => {
  const { gameService } = useGameContext();
  const { username } = useTelegramInitUserData();

  const game = gameService?.getGame();

  if (!game) {
    return null;
  }
  const player = game.getPlayer(username);

  return (
    <div className={s.bottomPanel}>
      <div className={s.playerStatus}>
        {player.action}
      </div>
    </div>
  );
});
BottomGamePanel.displayName = "BottomGamePanel";

export {
  BottomGamePanel,
};
