import { createContext } from "react";
import { Game } from "@durachok/engine";

const GameContext = createContext<Game | null>(null);

export {
  GameContext,
};
