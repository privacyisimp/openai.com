export type FooterColumnProps = {
  className?: string;
  sections: Array<{
    heading: string;
    links: Array<{
      text: string;
      href: string;
      hasExternalIcon?: boolean;
      iconSrc?: string;
    }>;
  }>;
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <div
      className={`text-base box-border caret-transparent gap-x-11 flex flex-col leading-5 gap-y-11 w-full md:text-[14.3005px] md:gap-x-10 md:leading-[22.5153px] md:gap-y-10 ${props.className || ""}`}
    >
      {props.sections.map((section, sectionIndex) => (
        <div
          key={sectionIndex}
          className="text-base box-border caret-transparent flex flex-col justify-between leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
        >
          <span
            role="heading"
            className="text-black/40 text-base box-border caret-transparent block leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
          >
            {section.heading}
          </span>
          <ul
            role="list"
            className="text-base box-border caret-transparent gap-x-5 flex flex-col leading-5 list-none gap-y-5 mt-4 pl-0 md:text-[14.3005px] md:gap-x-4 md:leading-[22.5153px] md:gap-y-4 md:mt-3"
          >
            {section.links.map((link, linkIndex) => (
              <li
                key={linkIndex}
                role="listitem"
                className="text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
              >
                <a
                  href={link.href}
                  className={
                    link.hasExternalIcon
                      ? "text-base items-center box-border caret-transparent gap-x-[4.8px] flex leading-5 w-fit md:text-[14.3005px] md:gap-x-[4.29014px] md:leading-[22.5153px]"
                      : "text-base box-border caret-transparent leading-5 md:text-[14.3005px] md:leading-[22.5153px]"
                  }
                >
                  {link.text}
                  {link.hasExternalIcon && link.iconSrc && (
                    <img
                      src={link.iconSrc}
                      alt="Icon"
                      className="text-base box-border caret-transparent leading-5 translate-x-px -translate-y-0.5 w-[9px] md:text-[14.3005px] md:leading-[22.5153px]"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
