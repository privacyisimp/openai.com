import { NewsCard } from "@/sections/NewsSection/components/NewsCard";

export const NewsGrid = () => {
  return (
    <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(1,minmax(0px,1fr))] max-w-full gap-y-6 w-full mx-auto px-6 md:grid-cols-[repeat(2,minmax(0px,1fr))] md:max-w-[1440px] md:px-8">
      <NewsCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/19.webp"
        imageAlt="Group Chat Art Card 1080x1080"
        title="Piloting group chats in ChatGPT"
        category="Product"
        date="Nov 13, 2025"
        href="/index/group-chats-in-chatgpt/"
        ariaLabel="Piloting group chats in ChatGPT - Product - Nov 13, 2025"
      />
      <NewsCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/33.webp"
        imageAlt="fighting-nyt-user-privacy-invasion > cover image"
        title="Fighting the New York Times’ invasion of user privacy"
        category="Security"
        date="Nov 12, 2025"
        href="/index/fighting-nyt-user-privacy-invasion/"
        ariaLabel="Fighting the New York Times’ invasion of user privacy - Security - Nov 12, 2025"
      />
      <NewsCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/24.webp"
        imageAlt="ChatGPT for Veterans > Cover Image"
        title="Free ChatGPT for transitioning U.S. servicemembers and veterans"
        category="Company"
        date="Nov 10, 2025"
        href="/index/chatgpt-for-veterans/"
        ariaLabel="Free ChatGPT for transitioning U.S. servicemembers and veterans - Company - Nov 10, 2025"
      />
      <NewsCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/34.webp"
        imageAlt="Prompt injection 1x1"
        title="Understanding prompt injections: a frontier security challenge "
        category="Security"
        date="Nov 7, 2025"
        href="/index/prompt-injections/"
        ariaLabel="Understanding prompt injections: a frontier security challenge  - Security - Nov 7, 2025"
      />
      <NewsCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/21.webp"
        imageAlt="Teen safety blueprint cover"
        title="Introducing the Teen Safety Blueprint"
        category="Company"
        date="Nov 6, 2025"
        href="/index/introducing-the-teen-safety-blueprint/"
        ariaLabel="Introducing the Teen Safety Blueprint - Company - Nov 6, 2025"
      />
      <NewsCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/25.webp"
        imageAlt="AI progress and recommendations"
        title="AI progress and recommendations"
        category="Company"
        date="Nov 6, 2025"
        href="/index/ai-progress-and-recommendations/"
        ariaLabel="AI progress and recommendations - Company - Nov 6, 2025"
      />
    </div>
  );
};
