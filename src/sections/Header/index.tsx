import { TopBar } from "@/sections/Header/components/TopBar";
import { Logo } from "@/components/Logo";

export const Header = () => {
  return (
    <header className="box-border caret-transparent">
      <TopBar />
      <Logo />
      <div className="absolute box-border caret-transparent hidden h-full pointer-events-none w-full z-[52] left-0 top-0 md:block"></div>
    </header>
  );
};
