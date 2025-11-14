export type ArticleCardProps = {
  imageUrl: string;
  imageAlt: string;
  title: string;
  category: string;
  readTime: string;
  href: string;
  ariaLabel: string;
  date?: string;
  containerClassName?: string;
  imageContainerClassName?: string;
  imageWrapperClassName?: string;
  titleClassName?: string;
  metaClassName?: string;
  categoryClassName?: string;
  metaSpanClassName?: string;
  readTimeClassName?: string;
};

export const ArticleCard = (props: ArticleCardProps) => {
  return (
    <div
      className={`box-border caret-transparent relative ${props.containerClassName || ""}`}
    >
      <div className="box-border caret-transparent relative">
        {props.imageContainerClassName && (
          <div className={props.imageContainerClassName}></div>
        )}
        <div className="box-border caret-transparent relative max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
          <div
            className={
              props.imageWrapperClassName ||
              "relative aspect-[4_/_5] box-border caret-transparent w-full"
            }
          >
            <div className="box-border caret-transparent h-full w-full">
              <div
                className={
                  props.imageContainerClassName ===
                  "absolute aspect-square bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"
                    ? "relative aspect-square box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4"
                    : "relative aspect-[4_/_5] box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4 md:transform-none"
                }
              >
                <img
                  alt={props.imageAlt}
                  sizes="(min-width: 1728px) 1728px, 100vw"
                  src={props.imageUrl}
                  className="absolute text-transparent box-border h-full max-w-full object-cover w-full inset-0"
                />
              </div>
            </div>
          </div>
        </div>
        <a
          aria-label={props.ariaLabel}
          href={props.href}
          className="box-border caret-transparent block w-full pt-4 after:accent-auto after:box-border after:caret-transparent after:text-black after:block after:text-[17px] after:not-italic after:normal-nums after:font-normal after:tracking-[-0.17px] after:leading-[27.999px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:inset-0 after:font-openai_sans"
        >
          <div className="box-border caret-transparent relative w-full">
            <div
              className={
                props.titleClassName ||
                "text-[32px] font-medium box-border caret-transparent tracking-[-0.64px] leading-[36.48px] mb-4 pr-0 md:text-[45.5962px] md:tracking-[-1.31981px] md:leading-[52.7955px] md:pr-20"
              }
            >
              {props.title}
            </div>
            <p
              className={
                props.metaClassName ||
                "text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-8"
              }
            >
              <span
                className={
                  props.categoryClassName ||
                  "box-border caret-transparent block min-h-[auto] min-w-[auto] md:min-h-0 md:min-w-0"
                }
              >
                {props.category}
              </span>
              <span
                className={
                  props.metaSpanClassName ||
                  "box-border caret-transparent gap-x-3 flex flex-wrap min-h-[auto] min-w-[auto] gap-y-2 md:min-h-0 md:min-w-0"
                }
              >
                {props.date && (
                  <time
                    className={
                      props.readTimeClassName ||
                      "text-black/40 box-border caret-transparent block text-nowrap"
                    }
                  >
                    {props.date}
                  </time>
                )}
                <span
                  className={
                    props.readTimeClassName ||
                    "text-black/40 box-border caret-transparent block min-h-[auto] min-w-[auto] text-nowrap md:min-h-0 md:min-w-0"
                  }
                >
                  {props.readTime}
                </span>
              </span>
            </p>
          </div>
        </a>
      </div>
    </div>
  );
};
