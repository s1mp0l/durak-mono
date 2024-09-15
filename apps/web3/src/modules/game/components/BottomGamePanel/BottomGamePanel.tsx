import { memo, useCallback } from "react";
import { useGame } from "@/modules/game/utils/hooks/useGame.ts";
import s from "./BottomGamePanel.module.css";
import { Button } from "@telegram-apps/telegram-ui";
import { usePlayerUserName } from "@/modules/game/utils/hooks/usePlayerUserName.ts";
import { useMakeBotMoves } from "@/modules/game/utils/hooks/useBots.ts";

const BottomGamePanel = memo(() => {
  const { game, updateGame } = useGame();
  const userName = usePlayerUserName();
  const player = game.getPlayer(userName);
  const botNames = ["bot1", "bot2"];

  const handleBotMoves = useCallback(() => {
    useMakeBotMoves(botNames, game); // TODO NOT HOOK
    updateGame();
  }, [game, updateGame, useMakeBotMoves]);

  const handleFinalise = useCallback(() => {
    game.finaliseRound();
    updateGame();
  }, [game, updateGame, useMakeBotMoves]);

  return (
    <div className={s.bottomPanel}>
      <div className={s.playerStatus}>
        {player.action}
      </div>

      <div className={s.buttons}>
        <Button onClick={handleBotMoves}>
          {"Bot moves"}
        </Button>

        <Button onClick={handleFinalise}>
          {"Finalise"}
        </Button>
      </div>
    </div>
  );
});
BottomGamePanel.displayName = "BottomGamePanel";

export {
  BottomGamePanel,
};
