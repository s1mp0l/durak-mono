import { createContext } from "react";
import { Game } from "@durachok/engine";
import { TVoidFn } from "@/shared/utils/types/TVoidFn.ts";

interface IGameContent {
  game: Game | null;
  updateGame: TVoidFn;
}

const initialGameContext: IGameContent = {
  game: null,
  updateGame: () => {
    // nothing!
  },
};

/* TEMP SOLUTION TO CONTROL RERENDER */
const GameContext = createContext<IGameContent>(initialGameContext);

export {
  GameContext,
};
