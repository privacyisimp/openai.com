import { Header } from "@/sections/Header";
import { Sidebar } from "@/sections/Sidebar";

export const App = () => {
  return (
    <body className="text-black text-[17px] not-italic normal-nums font-normal accent-auto bg-white box-border caret-transparent block tracking-[-0.17px] leading-[27.999px] list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible border-separate font-openai_sans">
      <Header />
      <Sidebar />
      <div className="box-border caret-transparent"></div>
      <div className="absolute box-border caret-transparent block"></div>
    </body>
  );
};
