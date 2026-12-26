import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  id: string;
  title?: string;
};

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ children, className, id, title }, ref) => {
    return (
      <section
        id={id}
        ref={ref}
        className={cn(
          "mx-auto w-full max-w-[1040px] scroll-mt-20 px-5 pt-28 pb-16",
          className,
        )}
      >
        {title && (
          <div className="mb-10 flex flex-col items-center gap-3 md:mb-14">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-50 md:text-3xl">
              {title}
            </h2>
            <span
              aria-hidden="true"
              className="h-1 w-14 rounded-full bg-sky-400"
            />
          </div>
        )}
        {children}
      </section>
    );
  },
);

Section.displayName = "Section";

export default Section;
