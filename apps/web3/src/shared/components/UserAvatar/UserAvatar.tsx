import { memo } from "react";
import { Avatar, Button, Text } from "@telegram-apps/telegram-ui";
import { useTelegramInitUserData } from "@/shared/hooks/useTelegramInitData.ts";

interface IUserAvatarProps {
  withUsername?: boolean;
}

const UserAvatar = memo<IUserAvatarProps>(({
  withUsername,
}) => {
  const {
    photoUrl,
    username
  } = useTelegramInitUserData();

  return (
    <Button before={
      (
        <Avatar
          size={28}
          src={photoUrl ?? "https://avatars.githubusercontent.com/u/84640980?v=4"}
        />
      )
    }
    >

      {withUsername ? <Text weight={"1"}>{username}</Text> : null}
    </Button>
  );
});
UserAvatar.displayName = "UserAvatar";

export { UserAvatar };
