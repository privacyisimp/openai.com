export const MobileMenuButton = () => {
  return (
    <button
      type="button"
      aria-label="Toggle navigation sidebar"
      className="text-black/40 bg-transparent caret-transparent block min-h-[auto] min-w-[auto] text-center px-0 py-5 md:hidden md:min-h-0 md:min-w-0"
    >
      <img
        src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-1.svg"
        alt="Icon"
        className="box-content caret-black w-auto md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[18px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
      />
    </button>
  );
};
