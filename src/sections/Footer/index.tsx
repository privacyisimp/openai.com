import { FooterContent } from "@/sections/Footer/components/FooterContent";
import { FooterBottom } from "@/sections/Footer/components/FooterBottom";

export const Footer = () => {
  return (
    <footer className="box-border caret-transparent mt-[120px] mb-8">
      <FooterContent />
      <FooterBottom />
    </footer>
  );
};
