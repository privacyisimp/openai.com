import { SectionHeader } from "@/components/SectionHeader";
import { BusinessCarousel } from "@/sections/BusinessSection/components/BusinessCarousel";

export const BusinessSection = () => {
  return (
    <div className="box-border caret-transparent w-full">
      <SectionHeader title="OpenAI for business" viewAllHref="/stories/" />
      <BusinessCarousel />
    </div>
  );
};
