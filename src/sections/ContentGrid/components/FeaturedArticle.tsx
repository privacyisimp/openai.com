import { ArticleCard } from "@/components/ArticleCard";

export const FeaturedArticle = () => {
  return (
    <div className="static self-start box-border caret-transparent col-end-auto col-start-auto grid-cols-[repeat(1,minmax(0px,1fr))] mb-6 top-auto md:sticky md:col-end-[span_3] md:col-start-[span_3] md:mb-0 md:top-16">
      <div className="box-border caret-transparent block px-6 md:hidden">
        <ArticleCard
          imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/28.webp"
          imageAlt="251016 16x9 staticBackup ArtCard DZ v31 (1)"
          title="Introducing ChatGPT Atlas, the browser with ChatGPT built in"
          category="Product"
          readTime="7 min read"
          href="/index/introducing-chatgpt-atlas/"
          ariaLabel="Introducing ChatGPT Atlas, the browser with ChatGPT built in - Product - Oct 21, 2025"
          imageContainerClassName="absolute aspect-[4_/_5] bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"
        />
      </div>
      <div className="relative box-border caret-transparent hidden px-6 md:block md:px-0">
        <div className="relative box-border caret-transparent">
          <div className="absolute aspect-video bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
            <div className="relative aspect-video box-border caret-transparent w-full">
              <div className="box-border caret-transparent h-full w-full">
                <div className="relative aspect-video box-border caret-transparent max-h-full max-w-full transform-none overflow-hidden left-2/4 top-2/4 md:translate-x-[-50.0%] md:translate-y-[-50.0%]">
                  <img
                    alt="251016 16x9 staticBackup ArtCard DZ v31 (1)"
                    sizes="(min-width: 1728px) 1728px, 100vw"
                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/28.webp"
                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                  />
                </div>
              </div>
            </div>
          </div>
          <a
            aria-label="Introducing ChatGPT Atlas, the browser with ChatGPT built in - Product - Oct 21, 2025"
            href="/index/introducing-chatgpt-atlas/"
            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
          >
            <div className="relative box-border caret-transparent w-full">
              <div className="text-[32px] font-medium box-border caret-transparent tracking-[-0.64px] leading-[36.48px] mb-4 pr-0 md:text-[45.5962px] md:tracking-[-1.31981px] md:leading-[52.7955px] md:pr-20">
                Introducing ChatGPT Atlas, the browser with ChatGPT built in
              </div>
              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-8">
                <span className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                  Product
                </span>
                <span className="box-border caret-transparent gap-x-3 flex flex-wrap min-h-0 min-w-0 gap-y-2 md:min-h-[auto] md:min-w-[auto]">
                  <span className="text-black/40 box-border caret-transparent block min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
                    7 min read
                  </span>
                </span>
              </p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};
