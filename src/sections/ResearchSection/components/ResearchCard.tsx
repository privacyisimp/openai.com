export type ResearchCardProps = {
  imageUrl: string;
  imageAlt: string;
  title: string;
  category: string;
  date: string;
  href: string;
  ariaLabel: string;
};

export const ResearchCard = (props: ResearchCardProps) => {
  return (
    <div className="relative box-border caret-transparent min-h-0 min-w-0 mb-8 md:min-h-[auto] md:min-w-[auto] md:mb-0">
      <div className="relative box-border caret-transparent">
        <div className="absolute aspect-[4_/_3] bg-black/10 box-border caret-transparent w-full rounded-[6.08px] left-0 top-0"></div>
        <div className="relative box-border caret-transparent max-w-[1440px] w-full overflow-hidden mx-auto rounded-[6.08px]">
          <div className="relative aspect-[4_/_3] box-border caret-transparent w-full">
            <div className="box-border caret-transparent h-full w-full">
              <div className="relative aspect-[4_/_3] box-border caret-transparent max-h-full max-w-full translate-x-[-50.0%] translate-y-[-50.0%] overflow-hidden left-2/4 top-2/4">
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
          <div className="relative box-border caret-transparent w-full">
            <div className="text-xl font-medium box-border caret-transparent tracking-[-0.2px] leading-6 mb-4 pr-0 md:text-[21.6995px] md:tracking-[-0.216995px] md:leading-[27.1611px] md:pr-8">
              {props.title}
            </div>
            <p className="text-sm font-medium box-border caret-transparent gap-x-3 flex flex-wrap tracking-[normal] leading-[19.6px] gap-y-2 pr-0 md:pr-3">
              <span className="box-border caret-transparent block">
                {props.category}
              </span>
              <span className="box-border caret-transparent gap-x-3 flex flex-wrap gap-y-2">
                <time className="text-black/40 box-border caret-transparent block text-nowrap">
                  {props.date}
                </time>
              </span>
            </p>
          </div>
        </a>
      </div>
    </div>
  );
};
