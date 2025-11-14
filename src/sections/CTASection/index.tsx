export const CTASection = () => {
  return (
    <div className="box-border caret-transparent max-w-full w-full mx-auto px-6 md:max-w-[1440px] md:px-8">
      <div className="bg-black/0 box-border caret-transparent grid grid-cols-[repeat(12,minmax(0px,1fr))] py-[120px] rounded-[6.08px]">
        <div className="box-border caret-transparent flex flex-col col-end-[span_12] col-start-[span_12] px-4 md:col-end-[span_8] md:col-start-3 md:px-0">
          <h2 className="text-[32px] font-medium box-border caret-transparent tracking-[-0.64px] leading-[36.48px] text-center md:text-[45.5962px] md:tracking-[-1.31981px] md:leading-[52.7955px]">
            Get started with ChatGPT
          </h2>
          <div className="items-center box-border caret-transparent flex flex-col justify-center">
            <div className="items-center box-border caret-transparent gap-x-3 flex flex-wrap justify-center gap-y-3 pt-8">
              <a
                href="/chatgpt/download/"
                className="text-sm font-medium items-center bg-black/0 box-border caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-nowrap px-5 rounded-[40px]"
              >
                Download
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
