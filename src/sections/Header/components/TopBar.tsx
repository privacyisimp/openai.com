import { MobileMenuButton } from "@/sections/Header/components/MobileMenuButton";
import { UserActions } from "@/sections/Header/components/UserActions";

export const TopBar = () => {
  return (
    <div className="fixed bg-white box-border caret-transparent flex h-[54px] justify-end z-[51] px-6 top-0 inset-x-0 md:h-16 md:px-8">
      <div className="items-center box-border caret-transparent flex flex-row-reverse mr-0 md:flex-row md:-mr-1">
        <MobileMenuButton />
        <UserActions />
      </div>
    </div>
  );
};
