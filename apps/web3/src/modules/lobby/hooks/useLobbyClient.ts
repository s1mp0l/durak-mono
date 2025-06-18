import { useMemo } from "react";
import { LobbyClient } from "../api/LobbyClient";

export const useLobbyClient = () => {
  const client = useMemo(
    () =>
      // TODO: Get base URL from environment or config
      new LobbyClient("http://localhost:3001/api"),
    [],
  );

  return client;
};
