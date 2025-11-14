import { SearchForm } from "@/sections/Hero/components/SearchForm";

export const Hero = () => {
  return (
    <div className="box-border caret-transparent h-[946px] max-h-[920px] max-w-full min-h-[400px] w-full -mb-20 mx-auto px-6 md:h-[896px] md:mb-[-120px] md:max-w-[1440px] md:px-8">
      <div className="relative box-border caret-transparent flex flex-col h-full justify-between w-full">
        <div className="box-border caret-transparent flex flex-col h-full justify-center w-full">
          <div className="items-center box-border caret-transparent flex flex-col justify-center">
            <span className="text-[28px] font-semibold box-border caret-transparent block tracking-[0.3px] leading-[34px] text-center mb-6 mx-auto">
              What can I help with?
            </span>
            <SearchForm />
          </div>
        </div>
      </div>
    </div>
  );
};
