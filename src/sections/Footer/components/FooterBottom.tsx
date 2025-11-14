import { SocialLinks } from "@/sections/Footer/components/SocialLinks";
import { Copyright } from "@/sections/Footer/components/Copyright";

export const FooterBottom = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-8 flex flex-col justify-normal max-w-full gap-y-8 w-full mx-auto px-6 md:gap-x-6 md:flex-row md:justify-between md:max-w-[1440px] md:gap-y-6 md:px-8">
      <SocialLinks />
      <Copyright />
      <div className="relative box-border caret-transparent">
        <button
          type="button"
          aria-label="Change language"
          className="text-sm font-medium items-center bg-black/0 caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-center text-nowrap px-5 py-0 rounded-full"
        >
          <span className="box-border caret-transparent gap-x-2 flex gap-y-2 text-nowrap">
            English
            <span className="text-black/60 box-border caret-transparent block text-nowrap">
              United States
            </span>
          </span>
        </button>
      </div>
    </div>
  );
};
