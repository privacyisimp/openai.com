import { DesktopSidebar } from "@/sections/Sidebar/components/DesktopSidebar";
import { MobileSidebar } from "@/sections/Sidebar/components/MobileSidebar";

export const Sidebar = () => {
  return (
    <div className="box-border caret-transparent grid grid-cols-[0px_1fr] md:grid-cols-[0px_200px_1fr]">
      <DesktopSidebar />
      <div className="relative box-border caret-transparent overflow-x-hidden overflow-y-auto">
        <nav className="absolute box-border caret-transparent hidden w-[200px] mt-[187px] px-5 right-0 top-0 md:block">
          <div className="fixed box-border caret-transparent max-h-[808px] overflow-x-hidden overflow-y-auto pb-[46px]">
            <div className="box-border caret-transparent w-40">
              <ul className="text-base font-bold box-border caret-transparent tracking-[normal] leading-5 list-none pl-0 md:text-sm md:font-medium md:leading-[22.96px]">
                <li className="relative text-base font-bold box-border caret-transparent leading-5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="/research/index/"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      Research
                    </a>
                    <span className="absolute text-base font-bold box-border caret-transparent block leading-5 opacity-100 pointer-events-none transform-none right-4 top-2/4 md:text-sm md:font-medium md:leading-[22.96px] md:opacity-0 md:translate-x-0.5 md:translate-y-[-50.0%] md:right-3">
                      <img
                        src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-6.svg"
                        alt="Icon"
                        className="text-black/40 text-base font-bold box-border caret-transparent leading-5 w-2.5 md:text-sm md:font-medium md:leading-[22.96px]"
                      />
                    </span>
                  </div>
                </li>
                <li className="relative text-base font-bold box-border caret-transparent leading-5 mt-0.5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="/safety/"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      Safety
                    </a>
                    <span className="absolute text-base font-bold box-border caret-transparent block leading-5 opacity-100 pointer-events-none transform-none right-4 top-2/4 md:text-sm md:font-medium md:leading-[22.96px] md:opacity-0 md:translate-x-0.5 md:translate-y-[-50.0%] md:right-3">
                      <img
                        src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-6.svg"
                        alt="Icon"
                        className="text-black/40 text-base font-bold box-border caret-transparent leading-5 w-2.5 md:text-sm md:font-medium md:leading-[22.96px]"
                      />
                    </span>
                  </div>
                </li>
                <li className="relative text-base font-bold box-border caret-transparent leading-5 mt-0.5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="/business/"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      For Business
                    </a>
                    <span className="absolute text-base font-bold box-border caret-transparent block leading-5 opacity-100 pointer-events-none transform-none right-4 top-2/4 md:text-sm md:font-medium md:leading-[22.96px] md:opacity-0 md:translate-x-0.5 md:translate-y-[-50.0%] md:right-3">
                      <img
                        src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-6.svg"
                        alt="Icon"
                        className="text-black/40 text-base font-bold box-border caret-transparent leading-5 w-2.5 md:text-sm md:font-medium md:leading-[22.96px]"
                      />
                    </span>
                  </div>
                </li>
                <li className="relative text-base font-bold box-border caret-transparent leading-5 mt-0.5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="/api/"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      For Developers
                    </a>
                    <span className="absolute text-base font-bold box-border caret-transparent block leading-5 opacity-100 pointer-events-none transform-none right-4 top-2/4 md:text-sm md:font-medium md:leading-[22.96px] md:opacity-0 md:translate-x-0.5 md:translate-y-[-50.0%] md:right-3">
                      <img
                        src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-6.svg"
                        alt="Icon"
                        className="text-black/40 text-base font-bold box-border caret-transparent leading-5 w-2.5 md:text-sm md:font-medium md:leading-[22.96px]"
                      />
                    </span>
                  </div>
                </li>
                <li className="relative text-base font-bold box-border caret-transparent leading-5 mt-0.5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="https://chatgpt.com/overview?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      ChatGPT
                    </a>
                    <span className="absolute text-base font-bold box-border caret-transparent block leading-5 opacity-100 pointer-events-none transform-none right-4 top-2/4 md:text-sm md:font-medium md:leading-[22.96px] md:opacity-0 md:translate-x-0.5 md:translate-y-[-50.0%] md:right-3">
                      <img
                        src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-6.svg"
                        alt="Icon"
                        className="text-black/40 text-base font-bold box-border caret-transparent leading-5 w-2.5 md:text-sm md:font-medium md:leading-[22.96px]"
                      />
                    </span>
                  </div>
                </li>
                <li className="relative text-base font-bold box-border caret-transparent leading-5 mt-0.5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="/sora/"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      Sora
                    </a>
                  </div>
                </li>
                <li className="relative text-base font-bold box-border caret-transparent leading-5 mt-0.5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="/stories/"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      Stories
                    </a>
                  </div>
                </li>
                <li className="relative text-base font-bold box-border caret-transparent leading-5 mt-0.5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="/about/"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      Company
                    </a>
                    <span className="absolute text-base font-bold box-border caret-transparent block leading-5 opacity-100 pointer-events-none transform-none right-4 top-2/4 md:text-sm md:font-medium md:leading-[22.96px] md:opacity-0 md:translate-x-0.5 md:translate-y-[-50.0%] md:right-3">
                      <img
                        src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-6.svg"
                        alt="Icon"
                        className="text-black/40 text-base font-bold box-border caret-transparent leading-5 w-2.5 md:text-sm md:font-medium md:leading-[22.96px]"
                      />
                    </span>
                  </div>
                </li>
                <li className="relative text-base font-bold box-border caret-transparent leading-5 mt-0.5 md:text-sm md:font-medium md:leading-[22.96px]">
                  <div className="relative text-base font-bold items-center box-border caret-transparent justify-between leading-5 w-full rounded-[6.08px] md:text-sm md:font-medium md:leading-[22.96px] before:accent-auto before:box-border before:caret-transparent before:text-black before:block before:text-base before:not-italic before:normal-nums before:font-bold before:h-full before:tracking-[normal] before:leading-5 before:list-outside before:list-none before:pointer-events-none before:absolute before:text-start before:indent-[0px] before:normal-case before:visible before:w-full before:z-[-1] before:rounded-[6.08px] before:border-separate before:left-0 before:top-0 before:font-openai_sans before:md:text-sm before:md:font-medium before:md:leading-[22.96px]">
                    <a
                      href="/news/"
                      className="text-base font-bold box-border caret-transparent block h-full leading-5 w-full pl-3 pr-5 py-2 md:text-sm md:font-medium md:leading-[22.96px]"
                    >
                      News
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="fixed box-border caret-transparent z-50 bottom-6">
            <div className="box-border caret-transparent flex h-8 md:hidden">
              <button
                type="button"
                aria-label="Navigate to another product."
                className="text-black/40 bg-transparent caret-transparent block text-center p-2 rounded-[6.08px] md:hidden"
              >
                <img
                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-7.svg"
                  alt="Icon"
                  className="box-border caret-transparent w-4"
                />
              </button>
            </div>
            <button
              type="button"
              aria-label="Navigate to another product."
              className="fixed text-black/40 bg-white caret-transparent hidden text-center mx-1 -my-0.5 p-2 rounded-full left-5 bottom-6 md:block"
            >
              <img
                src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-7.svg"
                alt="Icon"
                className="box-border caret-transparent w-4"
              />
            </button>
          </div>
        </nav>
        <MobileSidebar />
      </div>
      <div className="relative box-border caret-transparent pt-[54px] md:pt-16">
        <div className="box-border caret-transparent">
          <main className="relative box-border caret-transparent outline-transparent outline-offset-2 outline outline-2 z-[1]">
            <article className="box-border caret-transparent gap-x-20 flex flex-col gap-y-20 md:gap-x-[120px] md:gap-y-[120px]">
              <div className="box-border caret-transparent h-[946px] max-h-[920px] max-w-full min-h-[400px] w-full -mb-20 mx-auto px-6 md:h-[896px] md:mb-[-120px] md:max-w-[1440px] md:px-8">
                <div className="relative box-border caret-transparent flex flex-col h-full justify-between w-full">
                  <div className="box-border caret-transparent flex flex-col h-full justify-center w-full">
                    <div className="items-center box-border caret-transparent flex flex-col justify-center">
                      <span className="text-[28px] font-semibold box-border caret-transparent block tracking-[0.3px] leading-[34px] text-center mb-6 mx-auto">
                        What can I help with?
                      </span>
                      <div className="relative box-border caret-transparent max-w-screen-md w-full z-40 mx-auto">
                        <form className="relative box-border caret-transparent">
                          <label className="relative bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.06)_0px_2px_5px_0px,rgba(0,0,0,0.01)_0px_4px_4px_0px] box-border caret-transparent flex flex-col w-full border overflow-hidden pl-4 pr-[52px] py-4 rounded-2xl border-solid border-black/10 md:rounded-3xl">
                            <div className="absolute text-black/60 text-base box-border caret-transparent tracking-[-0.16px] leading-6 min-h-6 pointer-events-none w-full pt-4 px-4 left-0 top-0">
                              <div className="box-border caret-transparent translate-y-[-648px] md:-translate-y-48">
                                <div className="box-border caret-transparent opacity-0 text-ellipsis text-nowrap overflow-hidden md:opacity-100">
                                  What are some outdoor markets in Mexico City?
                                </div>
                                <div className="box-border caret-transparent opacity-100 text-ellipsis text-nowrap overflow-hidden md:opacity-0">
                                  Japan yen exchange rate
                                </div>
                              </div>
                            </div>
                            <textarea className="text-base bg-transparent box-border caret-transparent block tracking-[-0.16px] leading-6 w-full p-0"></textarea>
                          </label>
                          <div className="absolute box-border caret-transparent flex justify-end mt-auto right-3 bottom-3">
                            <button
                              type="submit"
                              aria-label="Send prompt to ChatGPT"
                              className="relative text-black/40 bg-black/0 caret-transparent block h-9 text-center w-9 p-0 rounded-full"
                            >
                              <img
                                src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/icon-11.svg"
                                alt="Icon"
                                className="box-border caret-transparent h-9 w-9"
                              />
                            </button>
                          </div>
                        </form>
                        <div className="box-border caret-transparent min-h-0 w-full mt-6 md:min-h-24">
                          <div className="box-border caret-transparent gap-x-2 flex flex-wrap justify-center max-w-none gap-y-2 w-full mx-auto md:max-w-[545px]">
                            <a
                              href="/business/"
                              className="text-sm font-medium items-center shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] box-border caret-transparent flex h-10 tracking-[normal] leading-[14px] text-nowrap border px-3 rounded-full border-solid border-black/10"
                            >
                              <span className="relative text-black/60 box-border caret-transparent block text-nowrap">
                                Learn about ChatGPT Business
                              </span>
                            </a>
                            <a
                              href="https://chatgpt.com/?hints=search&openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                              className="text-sm font-medium items-center shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] box-border caret-transparent flex h-10 tracking-[normal] leading-[14px] text-nowrap border px-3 rounded-full border-solid border-black/10"
                            >
                              <span className="relative text-black/60 box-border caret-transparent block text-nowrap">
                                Search with ChatGPT
                              </span>
                            </a>
                            <a
                              href="https://chatgpt.com/?mode=voice&openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
                              className="text-sm font-medium items-center shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] box-border caret-transparent flex h-10 tracking-[normal] leading-[14px] text-nowrap border px-3 rounded-full border-solid border-black/10"
                            >
                              <span className="relative text-black/60 box-border caret-transparent block text-nowrap">
                                Talk with ChatGPT
                              </span>
                            </a>
                            <a
                              href="/research/"
                              className="text-sm font-medium items-center shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] box-border caret-transparent flex h-10 tracking-[normal] leading-[14px] text-nowrap border px-3 rounded-full border-solid border-black/10"
                            >
                              <span className="relative text-black/60 box-border caret-transparent block text-nowrap">
                                Research
                              </span>
                            </a>
                            <button
                              type="button"
                              className="text-black/60 text-sm font-medium items-center bg-transparent shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.02)_0px_4px_6px_0px,rgba(0,0,0,0.05)_0px_0px_2px_0px] caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-center text-nowrap border px-3 py-0 rounded-full border-solid border-black/10"
                            >
                              <span className="relative box-border caret-transparent block text-nowrap">
                                More
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="box-border caret-transparent w-full">
                <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(1,minmax(0px,1fr))] max-w-none gap-y-6 w-full mx-0 px-0 md:grid-cols-[repeat(4,minmax(0px,1fr))] md:max-w-[1440px] md:mx-auto md:px-8">
                  <div className="static self-start box-border caret-transparent col-end-auto col-start-auto grid-cols-[repeat(1,minmax(0px,1fr))] mb-6 top-auto md:sticky md:col-end-[span_3] md:col-start-[span_3] md:mb-0 md:top-16">
                    <div className="box-border caret-transparent block px-6 md:hidden">
                      <div className="relative box-border caret-transparent">
                        <div className="absolute aspect-[4_/_5] bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-[4_/_5] box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-[4_/_5] box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4 md:transform-none">
                                <img
                                  alt="251016 16x9 staticBackup ArtCard DZ v31 (1)"
                                  sizes="(min-width: 1728px) 1728px, 100vw"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/28.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <a
                          aria-label="Introducing ChatGPT Atlas, the browser with ChatGPT built in - Product - Oct 21, 2025"
                          href="/index/introducing-chatgpt-atlas/"
                          className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                        >
                          <div className="relative box-border caret-transparent w-full">
                            <div className="text-[32px] font-medium box-border caret-transparent tracking-[-0.64px] leading-[36.48px] mb-4 pr-0 md:text-[45.5962px] md:tracking-[-1.31981px] md:leading-[52.7955px] md:pr-20">
                              Introducing ChatGPT Atlas, the browser with
                              ChatGPT built in
                            </div>
                            <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-8">
                              <span className="box-border caret-transparent block min-h-[auto] min-w-[auto] md:min-h-0 md:min-w-0">
                                Product
                              </span>
                              <span className="box-border caret-transparent gap-x-3 flex flex-wrap min-h-[auto] min-w-[auto] gap-y-2 md:min-h-0 md:min-w-0">
                                <span className="text-black/40 box-border caret-transparent block min-h-[auto] min-w-[auto] text-nowrap md:min-h-0 md:min-w-0">
                                  7 min read
                                </span>
                              </span>
                            </p>
                          </div>
                        </a>
                      </div>
                    </div>
                    <div className="relative box-border caret-transparent hidden px-6 md:block md:px-0">
                      <div className="relative box-border caret-transparent">
                        <div className="absolute aspect-video bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-video box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-video box-border caret-transparent max-h-full max-w-full transform-none overflow-hidden left-2/4 top-2/4 md:translate-x-[-50.0%] md:translate-y-[-50.0%]">
                                <img
                                  alt="251016 16x9 staticBackup ArtCard DZ v31 (1)"
                                  sizes="(min-width: 1728px) 1728px, 100vw"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/28.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <a
                          aria-label="Introducing ChatGPT Atlas, the browser with ChatGPT built in - Product - Oct 21, 2025"
                          href="/index/introducing-chatgpt-atlas/"
                          className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                        >
                          <div className="relative box-border caret-transparent w-full">
                            <div className="text-[32px] font-medium box-border caret-transparent tracking-[-0.64px] leading-[36.48px] mb-4 pr-0 md:text-[45.5962px] md:tracking-[-1.31981px] md:leading-[52.7955px] md:pr-20">
                              Introducing ChatGPT Atlas, the browser with
                              ChatGPT built in
                            </div>
                            <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-8">
                              <span className="box-border caret-transparent block min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]">
                                Product
                              </span>
                              <span className="box-border caret-transparent gap-x-3 flex flex-wrap min-h-0 min-w-0 gap-y-2 md:min-h-[auto] md:min-w-[auto]">
                                <span className="text-black/40 box-border caret-transparent block min-h-0 min-w-0 text-nowrap md:min-h-[auto] md:min-w-[auto]">
                                  7 min read
                                </span>
                              </span>
                            </p>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="box-border caret-transparent gap-x-4 grid col-end-[span_1] col-start-[span_1] grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-16 px-6 md:px-0">
                    <div className="relative box-border caret-transparent">
                      <div className="relative box-border caret-transparent">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="5-1 Blog ArtCard 1x1"
                                  sizes="(min-width: 1728px) 1728px, 100vw"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/22.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <a
                          aria-label="GPT-5.1: A smarter, more conversational ChatGPT - Product - Nov 12, 2025"
                          href="/index/gpt-5-1/"
                          className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                        >
                          <div className="relative box-border caret-transparent w-full">
                            <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                              GPT-5.1: A smarter, more conversational ChatGPT
                            </div>
                            <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                              <span className="box-border caret-transparent block">
                                Product
                              </span>
                              <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                                <span className="text-black/40 box-border caret-transparent block text-nowrap">
                                  7 min read
                                </span>
                              </span>
                            </p>
                          </div>
                        </a>
                      </div>
                    </div>
                    <div className="relative box-border caret-transparent">
                      <div className="relative box-border caret-transparent">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="Header Image Art Card-1"
                                  sizes="(min-width: 1728px) 1728px, 100vw"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/27.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <a
                          aria-label="Introducing GPT-5.1 for developers - Product - Nov 13, 2025"
                          href="/index/gpt-5-1-for-developers/"
                          className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                        >
                          <div className="relative box-border caret-transparent w-full">
                            <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                              Introducing GPT-5.1 for developers
                            </div>
                            <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                              <span className="box-border caret-transparent block">
                                Product
                              </span>
                              <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                                <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                  Nov 13, 2025
                                </time>
                                <span className="text-black/40 box-border caret-transparent block text-nowrap">
                                  8 min read
                                </span>
                              </span>
                            </p>
                          </div>
                        </a>
                      </div>
                    </div>
                    <div className="relative box-border caret-transparent pb-0 md:pb-[82.4062px]">
                      <div className="relative box-border caret-transparent">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="Sora 2 research blog cover art 16 x 9"
                                  sizes="(min-width: 1728px) 1728px, 100vw"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/36.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <a
                          aria-label="Sora 2 is here  - Research - Sep 30, 2025"
                          href="/index/sora-2/"
                          className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                        >
                          <div className="relative box-border caret-transparent w-full">
                            <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                              Sora 2 is here{" "}
                            </div>
                            <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                              <span className="box-border caret-transparent block">
                                Research
                              </span>
                              <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                                <span className="text-black/40 box-border caret-transparent block text-nowrap">
                                  8 min read
                                </span>
                              </span>
                            </p>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="box-border caret-transparent w-full">
                <div className="items-baseline box-border caret-transparent flex justify-between max-w-full mb-8 mx-auto px-6 md:max-w-[1440px] md:px-8">
                  <div className="box-border caret-transparent">
                    <h2 className="text-xl font-medium box-border caret-transparent tracking-[-0.2px] leading-6 md:text-[21.6995px] md:tracking-[-0.216995px] md:leading-[27.1611px]">
                      Latest news
                    </h2>
                  </div>
                  <a
                    href="/news/"
                    className="text-sm font-medium items-center box-border caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-nowrap rounded-bl rounded-br rounded-tl rounded-tr"
                  >
                    View all
                  </a>
                </div>
                <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(1,minmax(0px,1fr))] max-w-full gap-y-6 w-full mx-auto px-6 md:grid-cols-[repeat(2,minmax(0px,1fr))] md:max-w-[1440px] md:px-8">
                  <div className="relative box-border caret-transparent">
                    <div className="items-center box-border caret-transparent flex w-full overflow-hidden">
                      <div className="relative aspect-square box-border caret-transparent basis-[120px] shrink-0 md:basis-[185.008px]">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="Group Chat Art Card 1080x1080"
                                  sizes="basis-[7.5rem] md:basis-[11.563rem]"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/19.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <a
                        aria-label="Piloting group chats in ChatGPT - Product - Nov 13, 2025"
                        href="/index/group-chats-in-chatgpt/"
                        className="box-border caret-transparent block grow pl-5 md:pl-8 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                      >
                        <div className="box-border caret-transparent">
                          <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px]">
                            Piloting group chats in ChatGPT
                          </div>
                          <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2">
                            <span className="box-border caret-transparent block">
                              Product
                            </span>
                            <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                              <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                Nov 13, 2025
                              </time>
                            </span>
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="relative box-border caret-transparent">
                    <div className="items-center box-border caret-transparent flex w-full overflow-hidden">
                      <div className="relative aspect-square box-border caret-transparent basis-[120px] shrink-0 md:basis-[185.008px]">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="fighting-nyt-user-privacy-invasion > cover image"
                                  sizes="basis-[7.5rem] md:basis-[11.563rem]"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/33.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <a
                        aria-label="Fighting the New York Times’ invasion of user privacy - Security - Nov 12, 2025"
                        href="/index/fighting-nyt-user-privacy-invasion/"
                        className="box-border caret-transparent block grow pl-5 md:pl-8 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                      >
                        <div className="box-border caret-transparent">
                          <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px]">
                            Fighting the New York Times’ invasion of user
                            privacy
                          </div>
                          <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2">
                            <span className="box-border caret-transparent block">
                              Security
                            </span>
                            <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                              <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                Nov 12, 2025
                              </time>
                            </span>
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="relative box-border caret-transparent">
                    <div className="items-center box-border caret-transparent flex w-full overflow-hidden">
                      <div className="relative aspect-square box-border caret-transparent basis-[120px] shrink-0 md:basis-[185.008px]">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="ChatGPT for Veterans > Cover Image"
                                  sizes="basis-[7.5rem] md:basis-[11.563rem]"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/24.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <a
                        aria-label="Free ChatGPT for transitioning U.S. servicemembers and veterans - Company - Nov 10, 2025"
                        href="/index/chatgpt-for-veterans/"
                        className="box-border caret-transparent block grow pl-5 md:pl-8 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                      >
                        <div className="box-border caret-transparent">
                          <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px]">
                            Free ChatGPT for transitioning U.S. servicemembers
                            and veterans
                          </div>
                          <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2">
                            <span className="box-border caret-transparent block">
                              Company
                            </span>
                            <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                              <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                Nov 10, 2025
                              </time>
                            </span>
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="relative box-border caret-transparent">
                    <div className="items-center box-border caret-transparent flex w-full overflow-hidden">
                      <div className="relative aspect-square box-border caret-transparent basis-[120px] shrink-0 md:basis-[185.008px]">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="Prompt injection 1x1"
                                  sizes="basis-[7.5rem] md:basis-[11.563rem]"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/34.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <a
                        aria-label="Understanding prompt injections: a frontier security challenge  - Security - Nov 7, 2025"
                        href="/index/prompt-injections/"
                        className="box-border caret-transparent block grow pl-5 md:pl-8 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                      >
                        <div className="box-border caret-transparent">
                          <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px]">
                            Understanding prompt injections: a frontier security
                            challenge{" "}
                          </div>
                          <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2">
                            <span className="box-border caret-transparent block">
                              Security
                            </span>
                            <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                              <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                Nov 7, 2025
                              </time>
                            </span>
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="relative box-border caret-transparent">
                    <div className="items-center box-border caret-transparent flex w-full overflow-hidden">
                      <div className="relative aspect-square box-border caret-transparent basis-[120px] shrink-0 md:basis-[185.008px]">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="Teen safety blueprint cover"
                                  sizes="basis-[7.5rem] md:basis-[11.563rem]"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/21.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <a
                        aria-label="Introducing the Teen Safety Blueprint - Company - Nov 6, 2025"
                        href="/index/introducing-the-teen-safety-blueprint/"
                        className="box-border caret-transparent block grow pl-5 md:pl-8 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                      >
                        <div className="box-border caret-transparent">
                          <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px]">
                            Introducing the Teen Safety Blueprint
                          </div>
                          <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2">
                            <span className="box-border caret-transparent block">
                              Company
                            </span>
                            <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                              <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                Nov 6, 2025
                              </time>
                            </span>
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                  <div className="relative box-border caret-transparent">
                    <div className="items-center box-border caret-transparent flex w-full overflow-hidden">
                      <div className="relative aspect-square box-border caret-transparent basis-[120px] shrink-0 md:basis-[185.008px]">
                        <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                          <div className="relative aspect-square box-border caret-transparent w-full">
                            <div className="box-border caret-transparent h-full w-full">
                              <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                <img
                                  alt="AI progress and recommendations"
                                  sizes="basis-[7.5rem] md:basis-[11.563rem]"
                                  src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/25.webp"
                                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <a
                        aria-label="AI progress and recommendations - Company - Nov 6, 2025"
                        href="/index/ai-progress-and-recommendations/"
                        className="box-border caret-transparent block grow pl-5 md:pl-8 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                      >
                        <div className="box-border caret-transparent">
                          <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px]">
                            AI progress and recommendations
                          </div>
                          <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2">
                            <span className="box-border caret-transparent block">
                              Company
                            </span>
                            <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                              <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                Nov 6, 2025
                              </time>
                            </span>
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="box-border caret-transparent w-full">
                <div className="items-baseline box-border caret-transparent flex justify-between max-w-full mb-8 mx-auto px-6 md:max-w-[1440px] md:px-8">
                  <div className="box-border caret-transparent">
                    <h2 className="text-xl font-medium box-border caret-transparent tracking-[-0.2px] leading-6 md:text-[21.6995px] md:tracking-[-0.216995px] md:leading-[27.1611px]">
                      Stories
                    </h2>
                  </div>
                  <a
                    href="/stories/"
                    className="text-sm font-medium items-center box-border caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-nowrap rounded-bl rounded-br rounded-tl rounded-tr"
                  >
                    View all
                  </a>
                </div>
                <div className="box-border caret-transparent flex max-w-none mx-0 px-0 md:max-w-[1440px] md:mx-auto md:px-8">
                  <div className="box-border caret-transparent overflow-x-auto overflow-y-hidden w-full">
                    <div className="box-border caret-transparent gap-x-[normal] grid shrink-0 grid-cols-[repeat(3,minmax(0px,1fr))] min-w-[896px] gap-y-[normal] px-6 md:gap-x-6 md:min-w-0 md:gap-y-6 md:px-0">
                      <div className="relative box-border caret-transparent min-w-[33.3333%] snap-start mb-8 pl-6 md:mb-0 md:pl-0">
                        <div className="relative box-border caret-transparent">
                          <div className="absolute aspect-[4_/_5] bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                            <div className="relative aspect-[4_/_5] box-border caret-transparent w-full">
                              <div className="box-border caret-transparent h-full w-full">
                                <div className="relative aspect-[4_/_5] box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                  <img
                                    alt="GPT-5 user Pietro sits in a lush green garden while using ChatGPT on his phone."
                                    sizes="(min-width: 1728px) 1728px, 100vw"
                                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/35.webp"
                                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <a
                            aria-label="Coding and design with GPT-5 - GPT-5 - Aug 7, 2025"
                            href="/index/gpt-5-coding-design/"
                            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                          >
                            <div className="relative box-border caret-transparent w-full">
                              <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                                Coding and design with GPT-5
                              </div>
                              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                                <span className="box-border caret-transparent block">
                                  GPT-5
                                </span>
                                <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                                  <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                    Aug 7, 2025
                                  </time>
                                  <span className="text-black/40 box-border caret-transparent block text-nowrap">
                                    2 min read
                                  </span>
                                </span>
                              </p>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div className="relative box-border caret-transparent min-w-[33.3333%] snap-start mb-8 pl-6 md:mb-0 md:pl-0">
                        <div className="relative box-border caret-transparent">
                          <div className="absolute aspect-video bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                            <div className="relative aspect-video box-border caret-transparent w-full">
                              <div className="box-border caret-transparent h-full w-full">
                                <div className="relative aspect-video box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                  <img
                                    alt="OAI GPT5 Thumbnail clean Alpha Sarah 1920x1920"
                                    sizes="(min-width: 1728px) 1728px, 100vw"
                                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/29.webp"
                                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <a
                            aria-label="Creative writing with GPT-5 - GPT-5 - Aug 7, 2025"
                            href="/index/gpt-5-creative-writing/"
                            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                          >
                            <div className="relative box-border caret-transparent w-full">
                              <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                                Creative writing with GPT-5
                              </div>
                              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                                <span className="box-border caret-transparent block">
                                  GPT-5
                                </span>
                                <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                                  <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                    Aug 7, 2025
                                  </time>
                                  <span className="text-black/40 box-border caret-transparent block text-nowrap">
                                    2 min read
                                  </span>
                                </span>
                              </p>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div className="relative box-border caret-transparent min-w-[33.3333%] snap-start mb-8 pl-6 md:mb-0 md:pl-0">
                        <div className="relative box-border caret-transparent">
                          <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                            <div className="relative aspect-square box-border caret-transparent w-full">
                              <div className="box-border caret-transparent h-full w-full">
                                <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                  <img
                                    alt="OAI GPT5 Thumbnail clean Alpha Derya 1920x1920"
                                    sizes="(min-width: 1728px) 1728px, 100vw"
                                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/20.webp"
                                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <a
                            aria-label="Medical research with GPT-5 - GPT-5 - Aug 7, 2025"
                            href="/index/gpt-5-medical-research/"
                            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                          >
                            <div className="relative box-border caret-transparent w-full">
                              <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                                Medical research with GPT-5
                              </div>
                              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                                <span className="box-border caret-transparent block">
                                  GPT-5
                                </span>
                                <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                                  <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                    Aug 7, 2025
                                  </time>
                                  <span className="text-black/40 box-border caret-transparent block text-nowrap">
                                    2 min read
                                  </span>
                                </span>
                              </p>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="box-border caret-transparent w-full">
                <div className="items-baseline box-border caret-transparent flex justify-between max-w-full mb-8 mx-auto px-6 md:max-w-[1440px] md:px-8">
                  <div className="box-border caret-transparent">
                    <h2 className="text-xl font-medium box-border caret-transparent tracking-[-0.2px] leading-6 md:text-[21.6995px] md:tracking-[-0.216995px] md:leading-[27.1611px]">
                      Latest research
                    </h2>
                  </div>
                  <a
                    href="/research/index/"
                    className="text-sm font-medium items-center box-border caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-nowrap rounded-bl rounded-br rounded-tl rounded-tr"
                  >
                    View all
                  </a>
                </div>
                <div className="box-border caret-transparent flex max-w-none mx-0 px-0 md:max-w-[1440px] md:mx-auto md:px-8">
                  <div className="box-border caret-transparent w-full">
                    <div className="box-border caret-transparent gap-x-[normal] block shrink-0 grid-cols-none gap-y-[normal] px-6 md:gap-x-6 md:grid md:grid-cols-[repeat(2,minmax(0px,1fr))] md:gap-y-6 md:px-0">
                      <div className="relative box-border caret-transparent min-h-0 min-w-0 mb-8 md:min-h-[auto] md:min-w-[auto] md:mb-0">
                        <div className="relative box-border caret-transparent">
                          <div className="absolute aspect-[4_/_3] bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                            <div className="relative aspect-[4_/_3] box-border caret-transparent w-full">
                              <div className="box-border caret-transparent h-full w-full">
                                <div className="relative aspect-[4_/_3] box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                  <img
                                    alt="Minimal diagram of six circles arranged in a grid with several connecting lines. Some circles are filled with a dotted texture, highlighting selected nodes."
                                    sizes="(min-width: 1728px) 1728px, 100vw"
                                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/26.webp"
                                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <a
                            aria-label="Understanding neural networks through sparse circuits - Research - Nov 13, 2025"
                            href="/index/understanding-neural-networks-through-sparse-circuits/"
                            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                          >
                            <div className="relative box-border caret-transparent w-full">
                              <div className="text-xl font-medium box-border caret-transparent tracking-[-0.2px] leading-6 mb-4 pr-0 md:text-[21.6995px] md:tracking-[-0.216995px] md:leading-[27.1611px] md:pr-8">
                                Understanding neural networks through sparse
                                circuits
                              </div>
                              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                                <span className="box-border caret-transparent block">
                                  Research
                                </span>
                                <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                                  <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                    Nov 13, 2025
                                  </time>
                                </span>
                              </p>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div className="relative box-border caret-transparent min-h-0 min-w-0 mb-8 md:min-h-[auto] md:min-w-[auto] md:mb-0">
                        <div className="relative box-border caret-transparent">
                          <div className="absolute aspect-[4_/_3] bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                            <div className="relative aspect-[4_/_3] box-border caret-transparent w-full">
                              <div className="box-border caret-transparent h-full w-full">
                                <div className="relative aspect-[4_/_3] box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                  <img
                                    alt="IndQA > Cover Image"
                                    sizes="(min-width: 1728px) 1728px, 100vw"
                                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/23.webp"
                                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <a
                            aria-label="Introducing IndQA - Research - Nov 3, 2025"
                            href="/index/introducing-indqa/"
                            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                          >
                            <div className="relative box-border caret-transparent w-full">
                              <div className="text-xl font-medium box-border caret-transparent tracking-[-0.2px] leading-6 mb-4 pr-0 md:text-[21.6995px] md:tracking-[-0.216995px] md:leading-[27.1611px] md:pr-8">
                                Introducing IndQA
                              </div>
                              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                                <span className="box-border caret-transparent block">
                                  Research
                                </span>
                                <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                                  <time className="text-black/40 box-border caret-transparent block text-nowrap">
                                    Nov 3, 2025
                                  </time>
                                </span>
                              </p>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="box-border caret-transparent w-full">
                <div className="items-baseline box-border caret-transparent flex justify-between max-w-full mb-8 mx-auto px-6 md:max-w-[1440px] md:px-8">
                  <div className="box-border caret-transparent">
                    <h2 className="text-xl font-medium box-border caret-transparent tracking-[-0.2px] leading-6 md:text-[21.6995px] md:tracking-[-0.216995px] md:leading-[27.1611px]">
                      OpenAI for business
                    </h2>
                  </div>
                  <a
                    href="/stories/"
                    className="text-sm font-medium items-center box-border caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-nowrap rounded-bl rounded-br rounded-tl rounded-tr"
                  >
                    View all
                  </a>
                </div>
                <div className="box-border caret-transparent flex max-w-none mx-0 px-0 md:max-w-[1440px] md:mx-auto md:px-8">
                  <div className="box-border caret-transparent overflow-x-auto overflow-y-hidden w-full">
                    <div className="box-border caret-transparent gap-x-[normal] grid shrink-0 grid-cols-[repeat(3,minmax(0px,1fr))] min-w-[896px] gap-y-[normal] px-6 md:gap-x-6 md:min-w-0 md:gap-y-6 md:px-0">
                      <div className="relative box-border caret-transparent min-w-[33.3333%] snap-start mb-8 pl-6 md:mb-0 md:pl-0">
                        <div className="relative box-border caret-transparent">
                          <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                            <div className="relative aspect-square box-border caret-transparent w-full">
                              <div className="box-border caret-transparent h-full w-full">
                                <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                  <img
                                    alt="DNP > Cover Image"
                                    sizes="(min-width: 1728px) 1728px, 100vw"
                                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/32.webp"
                                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <a
                            aria-label="Knowledge preservation powered by ChatGPT - ChatGPT - Oct 28, 2025"
                            href="/index/dai-nippon-printing/"
                            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                          >
                            <div className="relative box-border caret-transparent w-full">
                              <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                                Knowledge preservation powered by ChatGPT
                              </div>
                              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                                <span className="box-border caret-transparent block">
                                  ChatGPT
                                </span>
                                <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2"></span>
                              </p>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div className="relative box-border caret-transparent min-w-[33.3333%] snap-start mb-8 pl-6 md:mb-0 md:pl-0">
                        <div className="relative box-border caret-transparent">
                          <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                            <div className="relative aspect-square box-border caret-transparent w-full">
                              <div className="box-border caret-transparent h-full w-full">
                                <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                  <img
                                    alt="Doppel > Cover Image"
                                    sizes="(min-width: 1728px) 1728px, 100vw"
                                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/30.webp"
                                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <a
                            aria-label="Doppel’s AI defense system stops attacks before they spread - API - Oct 28, 2025"
                            href="/index/doppel/"
                            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                          >
                            <div className="relative box-border caret-transparent w-full">
                              <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                                Doppel’s AI defense system stops attacks before
                                they spread
                              </div>
                              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                                <span className="box-border caret-transparent block">
                                  API
                                </span>
                                <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2"></span>
                              </p>
                            </div>
                          </a>
                        </div>
                      </div>
                      <div className="relative box-border caret-transparent min-w-[33.3333%] snap-start mb-8 pl-6 md:mb-0 md:pl-0">
                        <div className="relative box-border caret-transparent">
                          <div className="absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
                          <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
                            <div className="relative aspect-square box-border caret-transparent w-full">
                              <div className="box-border caret-transparent h-full w-full">
                                <div className="relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
                                  <img
                                    alt="oai steuerrecht 1.1"
                                    sizes="(min-width: 1728px) 1728px, 100vw"
                                    src="https://c.animaapp.com/mhyuv0lmvpUrOo/assets/31.webp"
                                    className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <a
                            aria-label="A law and tax firm redefines efficiency with ChatGPT Business - ChatGPT - Oct 27, 2025"
                            href="/index/steuerrecht/"
                            className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
                          >
                            <div className="relative box-border caret-transparent w-full">
                              <div className="text-base font-medium box-border caret-transparent tracking-[-0.16px] leading-5 mb-4 pr-0 md:text-[17.6995px] md:tracking-[-0.176995px] md:leading-[23.1951px] md:pr-8">
                                A law and tax firm redefines efficiency with
                                ChatGPT Business
                              </div>
                              <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
                                <span className="box-border caret-transparent block">
                                  ChatGPT
                                </span>
                                <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2"></span>
                              </p>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="box-border caret-transparent max-w-full w-full mx-auto px-6 md:max-w-[1440px] md:px-8">
                <div className="bg-black/0 box-border caret-transparent grid grid-cols-[repeat(12,minmax(0px,1fr))] py-[120px] rounded-[6.08px]">
                  <div className="box-border caret-transparent flex flex-col col-end-[span_12] col-start-[span_12] px-4 md:col-end-[span_8] md:col-start-3 md:px-0">
                    <h2 className="text-[32px] font-medium box-border caret-transparent tracking-[-0.64px] leading-[36.48px] text-center md:text-[45.5962px] md:tracking-[-1.31981px] md:leading-[52.7955px]">
                      Get started with ChatGPT
                    </h2>
                    <div className="items-center box-border caret-transparent flex flex-col justify-center">
                      <div className="items-center box-border caret-transparent gap-x-3 flex flex-wrap justify-center gap-y-3 pt-8">
                        <a
                          href="/chatgpt/download/"
                          className="text-sm font-medium items-center bg-black/0 box-border caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-nowrap px-5 rounded-[40px]"
                        >
                          Download
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
    </div>
  );
};
