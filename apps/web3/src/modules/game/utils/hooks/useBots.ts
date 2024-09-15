import { Game } from "@durachok/engine";
import { range } from "@telegram-apps/telegram-ui/dist/helpers/array";
import { Player } from "@durachok/transport/dist/schemas/game";
import { isNil } from "@/shared/utils/react-utils/IsNil.ts";

const makeAllPossibleDefendingMoves = (bot: Player, game: Game): boolean => {
  const tableTopToCover = [...game.tableTop.keys()];
  const botDeck = bot.deck;

  range(0, 5).forEach((pos) => {
    botDeck.forEach((card) => {
      try {
        game.coverCardOnTableTop(card, pos);
      } catch {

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
    } catch (e: unknown) {
      console.log((e as Error).message);
    }
  });
};

const useMakeBotMoves = (botNames: string[], game: Game) => {
  const bots = botNames.map((botName) => game.getPlayer(botName));

  const attackingBots = bots.filter((b) =>
    b.action !== "defend",
  );
  const defendingBot = bots.find((b) =>
    b.action === "defend",
  );

  attackingBots.forEach((b) =>
    makeAllPossibleAttackingMoves(b, game),
  );

  if (isNil(defendingBot)) {
    return;
  }

  makeAllPossibleDefendingMoves(defendingBot, game);
};

export {
  useMakeBotMoves,
};
