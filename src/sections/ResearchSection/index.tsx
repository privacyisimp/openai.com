import { SectionHeader } from "@/components/SectionHeader";
import { ResearchGrid } from "@/sections/ResearchSection/components/ResearchGrid";

export const ResearchSection = () => {
  return (
    <div className="box-border caret-transparent w-full">
      <SectionHeader title="Latest research" viewAllHref="/research/index/" />
      <div className="box-border caret-transparent flex max-w-none mx-0 px-0 md:max-w-[1440px] md:mx-auto md:px-8">
        <div className="box-border caret-transparent w-full">
          <ResearchGrid />
        </div>
      </div>
    </div>
  );
};
