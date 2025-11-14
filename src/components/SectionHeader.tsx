export type SectionHeaderProps = {
  title: string;
  viewAllHref: string;
};

export const SectionHeader = (props: SectionHeaderProps) => {
  return (
    <div className="items-baseline box-border caret-transparent flex justify-between max-w-full mb-8 mx-auto px-6 md:max-w-[1440px] md:px-8">
      <div className="box-border caret-transparent">
        <h2 className="text-xl font-medium box-border caret-transparent tracking-[-0.2px] leading-6 md:text-[21.6995px] md:tracking-[-0.216995px] md:leading-[27.1611px]">
          {props.title}
        </h2>
      </div>
      <a
        href={props.viewAllHref}
        className="text-sm font-medium items-center box-border caret-transparent gap-x-[4.2px] flex h-10 justify-center tracking-[normal] leading-[14px] min-h-8 outline-offset-2 gap-y-[4.2px] text-nowrap rounded-bl rounded-br rounded-tl rounded-tr"
      >
        View all
      </a>
    </div>
  );
};
