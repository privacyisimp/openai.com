import { ResearchCard } from "@/sections/ResearchSection/components/ResearchCard";

export const ResearchGrid = () => {
  return (
    <div className="box-border caret-transparent gap-x-[normal] block shrink-0 grid-cols-none gap-y-[normal] px-6 md:gap-x-6 md:grid md:grid-cols-[repeat(2,minmax(0px,1fr))] md:gap-y-6 md:px-0">
      <ResearchCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/26.webp"
        imageAlt="Minimal diagram of six circles arranged in a grid with several connecting lines. Some circles are filled with a dotted texture, highlighting selected nodes."
        title="Understanding neural networks through sparse circuits"
        category="Research"
        date="Nov 13, 2025"
        href="/index/understanding-neural-networks-through-sparse-circuits/"
        ariaLabel="Understanding neural networks through sparse circuits - Research - Nov 13, 2025"
      />
      <ResearchCard
        imageUrl="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/23.webp"
        imageAlt="IndQA > Cover Image"
        title="Introducing IndQA"
        category="Research"
        date="Nov 3, 2025"
        href="/index/introducing-indqa/"
        ariaLabel="Introducing IndQA - Research - Nov 3, 2025"
      />
    </div>
  );
};
