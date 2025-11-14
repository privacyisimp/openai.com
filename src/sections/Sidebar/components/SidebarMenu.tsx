export const SidebarMenu = () => {
  return (
    <div className="fixed text-base box-border caret-transparent leading-5 w-40 md:text-[14.3005px] md:leading-[22.5153px]">
      <div className="text-black/40 text-base box-border caret-transparent leading-5 px-2 py-4 md:text-[14.3005px] md:leading-[22.5153px] md:px-3 md:py-2">
        Switch to
      </div>
      <ul className="text-base box-border caret-transparent leading-5 list-none mt-0.5 pl-0 md:text-[14.3005px] md:leading-[22.5153px]">
        <li className="relative text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]">
          <a
            href="https://chatgpt.com/?openaicom-did=a9c7e8e4-daf1-4b87-a608-ab48d603062e&openaicom_referred=true"
            className="text-base box-border caret-transparent block leading-5 w-full px-2 py-4 rounded-[6.08px] md:text-[14.3005px] md:leading-[22.5153px] md:px-3 md:py-2"
          >
            ChatGPT
          </a>
        </li>
        <li className="relative text-base box-border caret-transparent leading-5 mt-0.5 md:text-[14.3005px] md:leading-[22.5153px]">
          <a
            href="https://sora.com/"
            className="text-base box-border caret-transparent block leading-5 w-full px-2 py-4 rounded-[6.08px] md:text-[14.3005px] md:leading-[22.5153px] md:px-3 md:py-2"
          >
            Sora
          </a>
        </li>
        <li className="relative text-base box-border caret-transparent leading-5 mt-0.5 md:text-[14.3005px] md:leading-[22.5153px]">
          <a
            href="https://platform.openai.com/"
            className="text-base box-border caret-transparent block leading-5 w-full px-2 py-4 rounded-[6.08px] md:text-[14.3005px] md:leading-[22.5153px] md:px-3 md:py-2"
          >
            API Platform
          </a>
        </li>
      </ul>
    </div>
  );
};
