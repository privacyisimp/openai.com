export const UserMenu = () => {
  return (
    <div className="relative box-border caret-transparent z-[51]">
      <div className="backdrop-blur-3xl box-border caret-transparent rounded-full">
        <button
          type="button"
          aria-label="Open Search"
          className="text-black/40 items-center bg-transparent caret-transparent flex h-10 justify-center outline-offset-2 text-center w-10 p-0 rounded-full"
        >
          <img
            src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-2.svg"
            alt="Icon"
            className="box-border caret-transparent w-4"
          />
        </button>
      </div>
    </div>
  );
};
