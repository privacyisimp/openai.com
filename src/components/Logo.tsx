export const Logo = () => {
  return (
    <div className="fixed box-border caret-transparent z-[53] -ml-1 left-6 top-0 md:left-8">
      <div className="box-border caret-transparent gap-x-3 flex h-[54px] gap-y-3 md:h-16">
        <div className="box-border caret-transparent">
          <a
            aria-label="OpenAI Home"
            href="/"
            className="relative items-center box-border caret-transparent flex h-full w-[94px]"
          >
            <div className="absolute box-border caret-transparent h-6 w-[91px] mt-[7px] left-auto md:mt-[3px] md:left-[1.5px]">
              <img
                src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-5.svg"
                alt="Icon"
                className="box-border caret-transparent w-[79px] md:w-[90px]"
              />
            </div>
          </a>
        </div>
        <button
          type="button"
          aria-label="Toggle navigation sidebar"
          className="text-black/40 bg-transparent caret-transparent hidden min-h-0 min-w-0 text-center p-5 md:block md:min-h-[auto] md:min-w-[auto]"
        >
          <img
            src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-1.svg"
            alt="Icon"
            className="box-content caret-black w-auto md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[18px] md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"
          />
        </button>
      </div>
    </div>
  );
};
