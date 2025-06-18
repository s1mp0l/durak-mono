import { memo } from "react";
import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import s from "./BottomGamePanel.module.css";
import {useTelegramInitUserData} from "@/shared/hooks/useTelegramInitData.ts";

const BottomGamePanel = memo(() => {
  const { game } = useGame();
  const { username } = useTelegramInitUserData();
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
