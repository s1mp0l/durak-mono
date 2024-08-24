import { memo } from "react";
import { PlayerHand } from "@/modules/game/components/PlayerHand/PlayerHand.tsx";
import { Game } from "@durachok/engine";

const GamePage = memo(() => {
  const game = new Game(["player1", "player2"], null);
  const attacker = game.getAttackingPlayerName();
  const player = game.getPlayer(attacker);
  console.log(player.deck);

  return (
    <div>
      <PlayerHand cards={player.deck} />
    </div>
  );
});
GamePage.displayName = "GreetingPage";

export { GamePage };
