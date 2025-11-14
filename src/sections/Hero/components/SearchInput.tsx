export const SearchInput = () => {
  return (
    <label className="relative bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.06)_0px_2px_5px_0px,rgba(0,0,0,0.01)_0px_4px_4px_0px] box-border caret-transparent flex flex-col w-full border overflow-hidden pl-4 pr-[52px] py-4 rounded-2xl border-solid border-black/10 md:rounded-3xl">
      <div className="absolute text-black/60 text-base box-border caret-transparent tracking-[-0.16px] leading-6 min-h-6 pointer-events-none w-full pt-4 px-4 left-0 top-0">
        <div className="box-border caret-transparent translate-y-[-648px] md:-translate-y-48">
          <div className="box-border caret-transparent opacity-0 text-ellipsis text-nowrap overflow-hidden md:opacity-100">
            What are some outdoor markets in Mexico City?
          </div>
          <div className="box-border caret-transparent opacity-100 text-ellipsis text-nowrap overflow-hidden md:opacity-0">
            Japan yen exchange rate
          </div>
        </div>
      </div>
      <textarea className="text-base bg-transparent box-border caret-transparent block tracking-[-0.16px] leading-6 w-full p-0"></textarea>
    </label>
  );
};
