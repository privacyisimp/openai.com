import { SidebarMenu } from "@/sections/Sidebar/components/SidebarMenu";

export const DesktopSidebar = () => {
  return (
    <div className="relative box-border caret-transparent hidden min-h-0 min-w-0 overflow-x-hidden overflow-y-auto md:block md:min-h-[auto] md:min-w-[auto]">
      <div className="absolute text-base font-medium box-border caret-transparent tracking-[normal] leading-5 w-[200px] mt-[187px] px-5 right-0 top-0 md:text-[14.3005px] md:leading-[22.5153px]">
        <SidebarMenu />
      </div>
    </div>
  );
};
