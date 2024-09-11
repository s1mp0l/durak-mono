import { Game } from "@durachok/engine";
import { range } from "@telegram-apps/telegram-ui/dist/helpers/array";
import { Player } from "@durachok/transport/dist/schemas/game";
import { isNil } from "@/shared/utils/react-utils/IsNil.ts";
import { useState } from "react";

const makeAllPossibleDefendingMoves = (bot: Player, game: Game): boolean => {
  const tableTopToCover = [...game.tableTop.keys()];
  const botDeck = bot.deck;

  console.log(`BOT TRYING TO DEFEND CARDS: ${tableTopToCover}`);
  range(0, 5).forEach((pos) => {
    botDeck.forEach((card) => {
      try {
        game.coverCardOnTableTop(card, pos);
      } catch {
        console.log("BOT DEFENSIVE MOVE FAILED");
      }
    });
  });

  return game.getCoveredCount() === tableTopToCover.length;
};

const makeAllPossibleAttackingMoves = (bot: Player, game: Game) => {
  const botDeck = bot.deck;
  botDeck.forEach((card) => {
    try {
      game.addCardToTableTop(bot.name, card);
    } catch {
      console.log("BOT ATTACKING MOVE FAILED");
    }
  });
};

const useMakeBotMoves = () => {
  const [defensiveRetries, setDefensiveRetries] = useState(0);
  const increaseDefensiveRetries = () => setDefensiveRetries((prev) => prev + 1);

  return (botNames: string[], game: Game) => {
    const bots = botNames.map((botName) => game.getPlayer(botName));

    const attackingBots = bots.filter((b) => b.action === "attack");
    const defendingBot = bots.find((b) => b.action === "defend");

    if (isNil(defendingBot)) {
      return;
    }

    attackingBots.forEach((b) => makeAllPossibleAttackingMoves(b, game));
    const successfulDefend = makeAllPossibleDefendingMoves(defendingBot, game);
    console.log(`DEFEND SUCCESS?: ${successfulDefend}`);
    increaseDefensiveRetries();

    console.log(`RETRIES: ${defensiveRetries}`);

    if (defensiveRetries >= 3) {
      game.finaliseRound();
      setDefensiveRetries(0);
    }
  };
};

export {
  useMakeBotMoves,
};
