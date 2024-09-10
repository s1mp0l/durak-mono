import { useInitData } from "@telegram-apps/sdk-react";
import { getNotNil } from "@/shared/utils/react-utils/IsNil.ts";

const usePlayerUserName = () => {
  const initData = getNotNil(useInitData(), ["usePlayerUserName"], "initData");
  const user = getNotNil(initData?.user, ["usePlayerUserName"], "user");

  return getNotNil(user.username, ["usePlayerUserName"], "username");
};

export { usePlayerUserName };
