export const LoginButton = () => {
  return (
    <div className="backdrop-blur-3xl bg-white/40 box-border caret-transparent hidden min-h-0 min-w-0 z-[51] rounded-[40px] md:block md:min-h-[auto] md:min-w-[auto]">
      <button
        type="button"
        className="text-sm font-medium items-center bg-black/0 caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-transparent outline-offset-2 outline outline-2 gap-y-[4.2px] text-center text-nowrap px-5 py-0 rounded-[40px]"
      >
        Log in
      </button>
    </div>
  );
};
