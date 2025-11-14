import { SectionHeader } from "@/components/SectionHeader";
import { NewsGrid } from "@/sections/NewsSection/components/NewsGrid";

export const NewsSection = () => {
  return (
    <div className="box-border caret-transparent w-full">
      <SectionHeader title="Latest news" viewAllHref="/news/" />
      <NewsGrid />
    </div>
  );
};
