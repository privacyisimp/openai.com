import { SectionHeader } from "@/components/SectionHeader";
import { StoriesCarousel } from "@/sections/StoriesSection/components/StoriesCarousel";

export const StoriesSection = () => {
  return (
    <div className="box-border caret-transparent w-full">
      <SectionHeader title="Stories" viewAllHref="/stories/" />
      <StoriesCarousel />
    </div>
  );
};
