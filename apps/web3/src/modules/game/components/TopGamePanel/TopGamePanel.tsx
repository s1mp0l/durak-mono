import { memo, useCallback } from "react";
import { useGameContext } from "@/modules/game/providers/GameContext.tsx";
import s from "./TopGamePanel.module.css";
import { Button } from "@telegram-apps/telegram-ui";
import { useTelegramInitUserData } from "@/shared/hooks/useTelegramInitData.ts";
import { useNavigate } from "react-router-dom";

const TopGamePanel = memo(() => {
  const { gameService } = useGameContext();
  const { username } = useTelegramInitUserData();
  const navigate = useNavigate();

  const handleResign = useCallback(async () => {
    if (!gameService) {
      return;
    }

    await gameService.resignPlayer(username);
    navigate(-1);
  }, [username, gameService, navigate]);

  return (
    <div className={s.topPanel}>
      <Button onClick={handleResign} style={{ backgroundColor: "#dc3545", color: "white" }}>
        {"Resign"}
      </Button>
    </div>
  );
});
TopGamePanel.displayName = "TopGamePanel";

export {
  TopGamePanel,
};
