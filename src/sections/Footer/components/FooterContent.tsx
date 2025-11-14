import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const FooterContent = () => {
  return (
    <div className="text-base font-medium box-border caret-transparent tracking-[normal] leading-5 max-w-full mb-16 mx-auto pt-12 px-6 md:text-[14.3005px] md:leading-[22.5153px] md:max-w-[1440px] md:mb-20 md:px-8">
      <div className="text-base box-border caret-transparent gap-x-[normal] flex flex-col leading-5 gap-y-[normal] md:text-[14.3005px] md:gap-x-6 md:flex-row md:leading-[22.5153px] md:gap-y-6">
        <FooterColumn
          sections={[
            {
              heading: "Our Research",
              links: [
                { text: "Research Index", href: "/research/index/" },
                { text: "Research Overview", href: "/research/" },
                { text: "Research Residency", href: "/residency/" },
                { text: "OpenAI for Science", href: "/science/" },
              ],
            },
            {
              heading: "Latest Advancements",
              links: [
                { text: "GPT-5", href: "/gpt-5/" },
                {
                  text: "OpenAI o3",
                  href: "/index/introducing-o3-and-o4-mini/",
                },
                {
                  text: "OpenAI o4-mini",
                  href: "/index/introducing-o3-and-o4-mini/",
                },
                { text: "GPT-4o", href: "/index/gpt-4o-system-card/" },
                {
                  text: "GPT-4o mini",
                  href: "/index/gpt-4o-mini-advancing-cost-efficient-intelligence/",
                },
                { text: "Sora", href: "/index/sora-system-card/" },
              ],
            },
            {
              heading: "Safety",
              links: [
                { text: "Safety Approach", href: "/safety/" },
                { text: "Security & Privacy", href: "/security-and-privacy/" },
                {
                  text: "Trust & Transparency",
                  href: "/trust-and-transparency/",
                },
              ],
            },
          ]}
        />
        <FooterColumn
          sections={[
            {
              heading: "ChatGPT",
              links: [
                {
                  text: "Explore ChatGPT",
                  href: "https://chatgpt.com/overview?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true",
                  hasExternalIcon: true,
                  iconSrc:
                    "https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg",
                },
                {
                  text: "Business",
                  href: "https://chatgpt.com/business/business-plan?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true",
                },
                {
                  text: "Enterprise",
                  href: "https://chatgpt.com/business/enterprise?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true",
                },
                {
                  text: "Education",
                  href: "https://chatgpt.com/business/education?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true",
                },
                {
                  text: "Pricing",
                  href: "https://chatgpt.com/pricing?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true",
                  hasExternalIcon: true,
                  iconSrc:
                    "https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg",
                },
                {
                  text: "Download",
                  href: "https://chatgpt.com/download?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true",
                  hasExternalIcon: true,
                  iconSrc:
                    "https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg",
                },
              ],
            },
            {
              heading: "Sora",
              links: [
                {
                  text: "Sora Overview",
                  href: "/sora/",
                },
                {
                  text: "Features",
                  href: "/sora/#features",
                },
                {
                  text: "Pricing",
                  href: "/sora/#pricing",
                },
                {
                  text: "Sora log in",
                  href: "https://sora.com/",
                  hasExternalIcon: true,
                  iconSrc:
                    "https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg",
                },
              ],
            },
            {
              heading: "API Platform",
              links: [
                {
                  text: "Platform Overview",
                  href: "/api/",
                },
                {
                  text: "Pricing",
                  href: "/api/pricing/",
                },
                {
                  text: "API log in",
                  href: "https://platform.openai.com/login",
                  hasExternalIcon: true,
                  iconSrc:
                    "https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg",
                },
                {
                  text: "Documentation",
                  href: "https://platform.openai.com/docs/overview",
                  hasExternalIcon: true,
                  iconSrc:
                    "https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg",
                },
                {
                  text: "Developer Forum",
                  href: "https://community.openai.com/",
                  hasExternalIcon: true,
                  iconSrc:
                    "https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg",
                },
              ],
            },
          ]}
        />
        <FooterColumn
          sections={[
            {
              heading: "For Business",
              links: [
                { text: "Business Overview", href: "/business/" },
                { text: "Solutions", href: "/solutions/" },
                { text: "Contact Sales", href: "/contact-sales/" },
              ],
            },
            {
              heading: "Company",
              links: [
                { text: "About Us", href: "/about/" },
                { text: "Our Charter", href: "/charter/" },
                { text: "Foundation", href: "/foundation/" },
                { text: "Careers", href: "/careers/" },
                { text: "Brand", href: "/brand/" },
              ],
            },
            {
              heading: "Support",
              links: [],
            },
            {
              heading: "More",
              links: [
                { text: "News", href: "/news/" },
                { text: "Stories", href: "/stories/" },
                { text: "Livestreams", href: "/live/" },
                { text: "Podcast", href: "/podcast/" },
                { text: "RSS", href: "/news/rss.xml" },
              ],
            },
          ]}
        />
        <FooterColumn
          className="mt-11 md:mt-0"
          sections={[
            {
              heading: "Terms & Policies",
              links: [
                { text: "Terms of Use", href: "/policies/terms-of-use/" },
                { text: "Privacy Policy", href: "/policies/privacy-policy/" },
                { text: "Other Policies ", href: "/policies/" },
              ],
            },
          ]}
        />
      </div>
    </div>
  );
};
