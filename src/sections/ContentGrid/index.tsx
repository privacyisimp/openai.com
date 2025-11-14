import { FeaturedArticle } from "@/sections/ContentGrid/components/FeaturedArticle";
import { ArticleList } from "@/sections/ContentGrid/components/ArticleList";

export const ContentGrid = () => {
  return (
    <div className="box-border caret-transparent w-full">
      <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(1,minmax(0px,1fr))] max-w-none gap-y-6 w-full mx-0 px-0 md:grid-cols-[repeat(4,minmax(0px,1fr))] md:max-w-[1440px] md:mx-auto md:px-8">
        <FeaturedArticle />
        <ArticleList />
      </div>
    </div>
  );
};
