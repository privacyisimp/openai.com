import { BusinessCard } from "@/sections/BusinessSection/components/BusinessCard";

export const BusinessCarousel = () => {
  return (
    <div className="box-border caret-transparent flex max-w-none mx-0 px-0 md:max-w-[1440px] md:mx-auto md:px-8">
      <div className="box-border caret-transparent overflow-x-auto overflow-y-hidden w-full">
        <div className="box-border caret-transparent gap-x-[normal] grid shrink-0 grid-cols-[repeat(3,minmax(0px,1fr))] min-w-[896px] gap-y-[normal] px-6 md:gap-x-6 md:min-w-0 md:gap-y-6 md:px-0">
          <BusinessCard
            imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/32.webp"
            imageAlt="DNP > Cover Image"
            title="Knowledge preservation powered by ChatGPT"
            category="ChatGPT"
            href="/index/dai-nippon-printing/"
            ariaLabel="Knowledge preservation powered by ChatGPT - ChatGPT - Oct 28, 2025"
          />
          <BusinessCard
            imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/30.webp"
            imageAlt="Doppel > Cover Image"
            title="Doppel’s AI defense system stops attacks before they spread"
            category="API"
            href="/index/doppel/"
            ariaLabel="Doppel’s AI defense system stops attacks before they spread - API - Oct 28, 2025"
          />
          <BusinessCard
            imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/31.webp"
            imageAlt="oai steuerrecht 1.1"
            title="A law and tax firm redefines efficiency with ChatGPT Business"
            category="ChatGPT"
            href="/index/steuerrecht/"
            ariaLabel="A law and tax firm redefines efficiency with ChatGPT Business - ChatGPT - Oct 27, 2025"
          />
        </div>
      </div>
    </div>
  );
};
