import { Hero } from "@/sections/Hero";
import { ContentGrid } from "@/sections/ContentGrid";
import { NewsSection } from "@/sections/NewsSection";
import { StoriesSection } from "@/sections/StoriesSection";
import { ResearchSection } from "@/sections/ResearchSection";
import { BusinessSection } from "@/sections/BusinessSection";
import { CTASection } from "@/sections/CTASection";

export const MainContent = () => {
  return (
    <div className="relative box-border caret-transparent pt-[54px] md:pt-16">
      <div className="box-border caret-transparent">
        <main className="relative box-border caret-transparent outline-transparent outline-offset-2 outline outline-2 z-[1]">
          <article className="box-border caret-transparent gap-x-20 flex flex-col gap-y-20 md:gap-x-[120px] md:gap-y-[120px]">
            <Hero />
            <ContentGrid />
            <NewsSection />
            <StoriesSection />
            <ResearchSection />
            <BusinessSection />
            <CTASection />
          </article>
          <div className="box-border caret-transparent"></div>
        </main>
        <footer className="box-border caret-transparent mt-[120px] mb-8">
          <div className="text-base font-medium box-border caret-transparent tracking-[normal] leading-5 max-w-full mb-16 mx-auto pt-12 px-6 md:text-[14.3005px] md:leading-[22.5153px] md:max-w-[1440px] md:mb-20 md:px-8">
            <div className="text-base box-border caret-transparent gap-x-[normal] flex flex-col leading-5 gap-y-[normal] md:text-[14.3005px] md:gap-x-6 md:flex-row md:leading-[22.5153px] md:gap-y-6">
              <div className="text-base box-border caret-transparent gap-x-11 flex flex-col leading-5 gap-y-11 w-full md:text-[14.3005px] md:gap-x-10 md:leading-[22.5153px] md:gap-y-10">
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    Our Research
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/research/index/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Research Index
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/research/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Research Overview
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/residency/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Research Residency
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/science/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        OpenAI for Science
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    Latest Advancements
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/gpt-5/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        GPT-5
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/index/introducing-o3-and-o4-mini/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        OpenAI o3
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/index/introducing-o3-and-o4-mini/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        OpenAI o4-mini
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/index/gpt-4o-system-card/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        GPT-4o
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/index/gpt-4o-mini-advancing-cost-efficient-intelligence/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        GPT-4o mini
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/index/sora-system-card/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Sora
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    Safety
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/safety/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Safety Approach
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/security-and-privacy/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Security &amp; Privacy
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/trust-and-transparency/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Trust &amp; Transparency
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="text-base box-border caret-transparent gap-x-11 flex flex-col leading-5 gap-y-11 w-full mt-11 md:text-[14.3005px] md:gap-x-10 md:leading-[22.5153px] md:gap-y-10 md:mt-0">
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    ChatGPT
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://chatgpt.com/overview?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                        className="text-base items-center box-border caret-transparent gap-x-[4.8px] flex leading-5 w-fit md:text-[14.3005px] md:gap-x-[4.29014px] md:leading-[22.5153px]"
                      >
                        Explore ChatGPT
                        <img
                          src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg"
                          alt="Icon"
                          className="text-base box-border caret-transparent leading-5 translate-x-px -translate-y-0.5 w-[9px] md:text-[14.3005px] md:leading-[22.5153px]"
                        />
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://chatgpt.com/business/business-plan?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Business
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://chatgpt.com/business/enterprise?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Enterprise
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://chatgpt.com/business/education?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Education
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://chatgpt.com/pricing?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                        className="text-base items-center box-border caret-transparent gap-x-[4.8px] flex leading-5 w-fit md:text-[14.3005px] md:gap-x-[4.29014px] md:leading-[22.5153px]"
                      >
                        Pricing
                        <img
                          src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg"
                          alt="Icon"
                          className="text-base box-border caret-transparent leading-5 translate-x-px -translate-y-0.5 w-[9px] md:text-[14.3005px] md:leading-[22.5153px]"
                        />
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://chatgpt.com/download?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                        className="text-base items-center box-border caret-transparent gap-x-[4.8px] flex leading-5 w-fit md:text-[14.3005px] md:gap-x-[4.29014px] md:leading-[22.5153px]"
                      >
                        Download
                        <img
                          src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg"
                          alt="Icon"
                          className="text-base box-border caret-transparent leading-5 translate-x-px -translate-y-0.5 w-[9px] md:text-[14.3005px] md:leading-[22.5153px]"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    Sora
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/sora/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Sora Overview
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/sora/#features"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Features
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/sora/#pricing"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Pricing
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://sora.com/"
                        className="text-base items-center box-border caret-transparent gap-x-[4.8px] flex leading-5 w-fit md:text-[14.3005px] md:gap-x-[4.29014px] md:leading-[22.5153px]"
                      >
                        Sora log in
                        <img
                          src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg"
                          alt="Icon"
                          className="text-base box-border caret-transparent leading-5 translate-x-px -translate-y-0.5 w-[9px] md:text-[14.3005px] md:leading-[22.5153px]"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    API Platform
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/api/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Platform Overview
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/api/pricing/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Pricing
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://platform.openai.com/login"
                        className="text-base items-center box-border caret-transparent gap-x-[4.8px] flex leading-5 w-fit md:text-[14.3005px] md:gap-x-[4.29014px] md:leading-[22.5153px]"
                      >
                        API log in
                        <img
                          src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg"
                          alt="Icon"
                          className="text-base box-border caret-transparent leading-5 translate-x-px -translate-y-0.5 w-[9px] md:text-[14.3005px] md:leading-[22.5153px]"
                        />
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://platform.openai.com/docs/overview"
                        className="text-base items-center box-border caret-transparent gap-x-[4.8px] flex leading-5 w-fit md:text-[14.3005px] md:gap-x-[4.29014px] md:leading-[22.5153px]"
                      >
                        Documentation
                        <img
                          src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg"
                          alt="Icon"
                          className="text-base box-border caret-transparent leading-5 translate-x-px -translate-y-0.5 w-[9px] md:text-[14.3005px] md:leading-[22.5153px]"
                        />
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="https://community.openai.com/"
                        className="text-base items-center box-border caret-transparent gap-x-[4.8px] flex leading-5 w-fit md:text-[14.3005px] md:gap-x-[4.29014px] md:leading-[22.5153px]"
                      >
                        Developer Forum
                        <img
                          src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-13.svg"
                          alt="Icon"
                          className="text-base box-border caret-transparent leading-5 translate-x-px -translate-y-0.5 w-[9px] md:text-[14.3005px] md:leading-[22.5153px]"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="text-base box-border caret-transparent gap-x-11 flex flex-col leading-5 gap-y-11 w-full mt-11 md:text-[14.3005px] md:gap-x-10 md:leading-[22.5153px] md:gap-y-10 md:mt-0">
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    For Business
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/business/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Business Overview
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/solutions/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Solutions
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/contact-sales/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Contact Sales
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    Company
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/about/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        About Us
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/charter/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Our Charter
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/foundation/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Foundation
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/careers/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Careers
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/brand/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Brand
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    Support
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  ></ul>
                </div>
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    More
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/news/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        News
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/stories/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Stories
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/live/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Livestreams
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/podcast/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Podcast
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/news/rss.xml"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        RSS
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="text-base box-border caret-transparent gap-x-11 flex flex-col leading-5 gap-y-11 w-full mt-11 md:text-[14.3005px] md:gap-x-10 md:leading-[22.5153px] md:gap-y-10 md:mt-0">
                <div className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                  <span
                    role="heading"
                    className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  >
                    Terms &amp; Policies
                  </span>
                  <ul
                    role="list"
                    className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
                  >
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/policies/terms-of-use/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Terms of Use
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/policies/privacy-policy/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Privacy Policy
                      </a>
                    </li>
                    <li
                      role="listitem"
                      className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                    >
                      <a
                        href="/policies/"
                        className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                      >
                        Other Policies{" "}
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="items-center box-border caret-transparent gap-x-8 flex flex-col justify-normal max-w-full gap-y-8 w-full mx-auto px-6 md:gap-x-6 md:flex-row md:justify-between md:max-w-[1440px] md:gap-y-6 md:px-8">
            <div className="box-border caret-transparent gap-x-6 flex justify-between gap-y-6 md:justify-start">
              <a
                href="https://x.com/OpenAI"
                aria-label="X"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-14.svg"
                  alt="Icon"
                  className="box-border caret-transparent w-4"
                />
              </a>
              <a
                href="https://www.youtube.com/OpenAI"
                aria-label="YouTube"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-15.svg"
                  alt="Icon"
                  className="box-border caret-transparent w-4"
                />
              </a>
              <a
                href="https://www.linkedin.com/company/openai"
                aria-label="LinkedIn"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-16.svg"
                  alt="Icon"
                  className="box-border caret-transparent w-4"
                />
              </a>
              <a
                href="https://github.com/openai"
                aria-label="GitHub"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-17.svg"
                  alt="Icon"
                  className="box-border caret-transparent w-[17px]"
                />
              </a>
              <a
                href="https://www.instagram.com/openai/"
                aria-label="Instagram"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-18.svg"
                  alt="Icon"
                  className="box-border caret-transparent w-4"
                />
              </a>
              <a
                href="https://www.tiktok.com/@openai"
                aria-label="TikTok"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-19.svg"
                  alt="Icon"
                  className="box-border caret-transparent w-4"
                />
              </a>
              <a
                href="https://discord.gg/openai"
                aria-label="Discord"
                className="box-border caret-transparent block"
              >
                <img
                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-20.svg"
                  alt="Icon"
                  className="box-border caret-transparent w-[17px]"
                />
              </a>
            </div>
            <div className="box-border caret-transparent gap-x-2 flex flex-wrap justify-center gap-y-2">
              <span className="text-base font-medium box-border caret-transparent block tracking-[normal] leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
                OpenAI © 2015–2025
              </span>
              <button
                type="button"
                className="text-base font-medium bg-transparent caret-transparent block tracking-[normal] leading-5 text-center decoration-zinc-200 underline underline-offset-2 p-0 md:text-[14.3005px] md:leading-[22.5153px]"
              >
                Manage Cookies
              </button>
            </div>
            <div className="relative box-border caret-transparent">
              <button
                type="button"
                aria-label="Change language"
                className="text-sm font-medium items-center bg-black/0 caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-center text-nowrap px-5 py-0 rounded-full"
              >
                <span className="box-border caret-transparent gap-x-2 flex gap-y-2 text-nowrap">
                  English
                  <span className="text-black/60 box-border caret-transparent block text-nowrap">
                    United States
                  </span>
                </span>
              </button>
            </div>
          </div>
        </footer>
      </div>
      <div className="absolute box-border caret-transparent block h-full pointer-events-none w-full z-[2] left-0 top-0 md:hidden"></div>
    </div>
  );
};
