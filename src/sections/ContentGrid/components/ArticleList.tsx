import { ArticleCard } from "@/components/ArticleCard";

export const ArticleList = () => {
  return (
    <div className="box-border caret-transparent gap-x-4 grid col-end-[span_1] col-start-[span_1] grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-16 px-6 md:px-0">
      <ArticleCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/22.webp"
        imageAlt="5-1 Blog ArtCard 1x1"
        title="GPT-5.1: A smarter, more conversational ChatGPT"
        category="Product"
        readTime="7 min read"
        href="/index/gpt-5-1/"
        ariaLabel="GPT-5.1: A smarter, more conversational ChatGPT - Product - Nov 12, 2025"
        imageContainerClassName="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"
        titleClassName="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8"
        metaClassName="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3"
      />
      <ArticleCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/27.webp"
        imageAlt="Header Image Art Card-1"
        title="Introducing GPT-5.1 for developers"
        category="Product"
        readTime="8 min read"
        href="/index/gpt-5-1-for-developers/"
        ariaLabel="Introducing GPT-5.1 for developers - Product - Nov 13, 2025"
        date="Nov 13, 2025"
        imageContainerClassName="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"
        imageWrapperClassName="relative aspect-square box-border caret-transparent w-full"
        titleClassName="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8"
        metaClassName="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3"
        categoryClassName="box-border caret-transparent block"
        metaSpanClassName="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2"
        readTimeClassName="text-black/40 box-border caret-transparent block text-nowrap"
      />
      <ArticleCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/36.webp"
        imageAlt="Sora 2 research blog cover art 16 x 9"
        title="Sora 2 is here "
        category="Research"
        readTime="8 min read"
        href="/index/sora-2/"
        ariaLabel="Sora 2 is here  - Research - Sep 30, 2025"
        containerClassName="relative box-border caret-transparent pb-0 md:pb-[82.4062px]"
        imageContainerClassName="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"
        imageWrapperClassName="relative aspect-square box-border caret-transparent w-full"
        titleClassName="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8"
        metaClassName="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3"
        categoryClassName="box-border caret-transparent block"
        metaSpanClassName="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2"
        readTimeClassName="text-black/40 box-border caret-transparent block text-nowrap"
      />
    </div>
  );
};
