import { SearchInput } from "@/sections/Hero/components/SearchInput";
import { SubmitButton } from "@/sections/Hero/components/SubmitButton";

export const SearchForm = () => {
  return (
    <div className="relative box-border caret-transparent max-w-screen-md w-full z-40 mx-auto">
      <form className="relative box-border caret-transparent">
        <SearchInput />
        <SubmitButton />
      </form>
      <div className="box-border caret-transparent min-h-0 w-full mt-6 md:min-h-24">
        <div className="box-border caret-transparent gap-x-2 flex flex-wrap justify-center max-w-none gap-y-2 w-full mx-auto md:max-w-[545px]">
          <a
            href="/business/"
            className="text-sm font-medium items-center shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] box-border caret-transparent flex h-10 tracking-[normal] leading-[14px] text-nowrap border px-3 rounded-full border-solid border-black/10"
          >
            <span className="relative text-black/60 box-border caret-transparent block text-nowrap">
              Learn about ChatGPT Business
            </span>
          </a>
          <a
            href="https://chatgpt.com/?hints=search&openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
            className="text-sm font-medium items-center shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] box-border caret-transparent flex h-10 tracking-[normal] leading-[14px] text-nowrap border px-3 rounded-full border-solid border-black/10"
          >
            <span className="relative text-black/60 box-border caret-transparent block text-nowrap">
              Search with ChatGPT
            </span>
          </a>
          <a
            href="https://chatgpt.com/?mode=voice&openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
            className="text-sm font-medium items-center shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] box-border caret-transparent flex h-10 tracking-[normal] leading-[14px] text-nowrap border px-3 rounded-full border-solid border-black/10"
          >
            <span className="relative text-black/60 box-border caret-transparent block text-nowrap">
              Talk with ChatGPT
            </span>
          </a>
          <a
            href="/research/"
            className="text-sm font-medium items-center shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] box-border caret-transparent flex h-10 tracking-[normal] leading-[14px] text-nowrap border px-3 rounded-full border-solid border-black/10"
          >
            <span className="relative text-black/60 box-border caret-transparent block text-nowrap">
              Research
            </span>
          </a>
          <button
            type="button"
            className="text-black/60 text-sm font-medium items-center bg-transparent shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-center text-nowrap border px-3 py-0 rounded-full border-solid border-black/10"
          >
            <span className="relative box-border caret-transparent block text-nowrap">
              More
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
