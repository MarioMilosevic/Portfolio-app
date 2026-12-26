import Section from "@/components/others/Section";
import CompanyExperience from "@/components/experience/CompanyExperience";
import { EXPERIENCES } from "@/lib/constants";
import { forwardRef, RefObject } from "react";
import { useIntersecting } from "@/hooks/useIntersecting";

const Experience = forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  (_, ref) => {
    useIntersecting(ref as RefObject<HTMLDivElement>);
    return (
      <Section
        id="experience"
        ref={ref}
        className="invisible"
        title="Experience"
      >
        <div className="flex flex-col gap-8">
          {EXPERIENCES.map((exp) => (
            <CompanyExperience key={exp.companyName} exp={exp} />
          ))}
        </div>
      </Section>
    );
  },
);

Experience.displayName = "Experience";

export default Experience;
