import { StoryCard } from "@/sections/StoriesSection/components/StoryCard";

export const StoriesCarousel = () => {
  return (
    <div className="box-border caret-transparent flex max-w-none mx-0 px-0 md:max-w-[1440px] md:mx-auto md:px-8">
      <div className="box-border caret-transparent overflow-x-auto overflow-y-hidden w-full">
        <div className="box-border caret-transparent gap-x-[normal] grid shrink-0 grid-cols-[repeat(3,minmax(0px,1fr))] min-w-[896px] gap-y-[normal] px-6 md:gap-x-6 md:min-w-0 md:gap-y-6 md:px-0">
          <StoryCard
            imageAlt="GPT-5 user Pietro sits in a lush green garden while using ChatGPT on his phone."
            imageSrc="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/35.webp"
            title="Coding and design with GPT-5"
            category="GPT-5"
            date="Aug 7, 2025"
            readTime="2 min read"
            href="/index/gpt-5-coding-design/"
            ariaLabel="Coding and design with GPT-5 - GPT-5 - Aug 7, 2025"
            colorVariant=""
          />
          <StoryCard
            imageAlt="OAI GPT5 Thumbnail clean Alpha Sarah 1920x1920"
            imageSrc="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/29.webp"
            title="Creative writing with GPT-5"
            category="GPT-5"
            date="Aug 7, 2025"
            readTime="2 min read"
            href="/index/gpt-5-creative-writing/"
            ariaLabel="Creative writing with GPT-5 - GPT-5 - Aug 7, 2025"
            colorVariant=""
          />
          <StoryCard
            imageAlt="OAI GPT5 Thumbnail clean Alpha Derya 1920x1920"
            imageSrc="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/20.webp"
            title="Medical research with GPT-5"
            category="GPT-5"
            date="Aug 7, 2025"
            readTime="2 min read"
            href="/index/gpt-5-medical-research/"
            ariaLabel="Medical research with GPT-5 - GPT-5 - Aug 7, 2025"
            colorVariant=""
          />
        </div>
      </div>
    </div>
  );
};
