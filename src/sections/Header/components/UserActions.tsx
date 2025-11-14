import { UserMenu } from "@/sections/Header/components/UserMenu";
import { LoginButton } from "@/sections/Header/components/LoginButton";

export const UserActions = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-2 flex gap-y-2">
      <UserMenu />
      <LoginButton />
    </div>
  );
};
