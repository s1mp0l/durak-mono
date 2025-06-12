import {useInitData, type User} from "@telegram-apps/sdk-react";
import {useMemo} from "react";

interface IUserDataAggregated extends Omit<User, "username" | "id"> {
  username: string;
  id: string;
}

const useTelegramInitUserData = () => {
  const initData = useInitData();

  return useMemo<IUserDataAggregated>(() => {
    const userDataRaw = Object.assign({}, initData?.user);

    if (!userDataRaw) {
      throw new Error("No user data available");
    }

    return {
      ...userDataRaw,
      username: userDataRaw.username ?? userDataRaw.firstName,
      id: userDataRaw.id.toString()
    };
  }, [initData]);
}

export {
  useTelegramInitUserData,
}