import { memo, useMemo } from "react";
import { useInitData } from "@telegram-apps/sdk-react";
import { Avatar, Button, Text } from "@telegram-apps/telegram-ui";

interface IUserAvatarProps {
  withUsername?: boolean;
}

interface UserData {
  username?: string;
  photoUrl?: string;
}

const UserAvatar = memo<IUserAvatarProps>(({
  withUsername,
}) => {
  const initData = useInitData();

  const data = useMemo<UserData | undefined>(() => {
    if (!initData?.user) {
      return;
    }
    const { username, photoUrl } = initData.user;

    return {
      username,
      photoUrl,
    };
  }, [initData]);

  return (
    <Button before={
      (
        <Avatar
          size={28}
          src={data?.photoUrl ?? "https://avatars.githubusercontent.com/u/84640980?v=4"}
        />
      )
    }
    >

      {withUsername ? <Text weight={"1"}>{data?.username}</Text> : null}
    </Button>
  );
});
UserAvatar.displayName = "UserAvatar";

export { UserAvatar };
