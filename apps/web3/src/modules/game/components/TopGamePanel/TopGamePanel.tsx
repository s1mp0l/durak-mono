import { memo, useCallback } from "react";
import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import s from "./TopGamePanel.module.css";
import { Button } from "@telegram-apps/telegram-ui";
import { usePlayerUserName } from "@/modules/game/utils/hooks/usePlayerUserName.ts";
import { useNavigate } from "react-router-dom";

const TopGamePanel = memo(() => {
  const { game, updateGame } = useGame();
  const { username } = useTelegramInitUserData();
  const navigate = useNavigate();

  const handleResign = useCallback(() => {
    game.resignPlayer(userName);
    updateGame();
    navigate(-1);
  }, [userName, game]);

  return (
    <div className={s.topPanel}>
      <Button onClick={handleResign} style={{ backgroundColor: '#dc3545', color: 'white' }}>
        {"Resign"}
      </Button>
    </div>
  );
});
TopGamePanel.displayName = "TopGamePanel";

export {
  TopGamePanel,
};
