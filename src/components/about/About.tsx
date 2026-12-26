import Section from "@/components/others/Section";
import ContactInformation from "@/components/about/ContactInformation";
import {} from "@/lib/constants";
import { useIntersecting } from "@/hooks/useIntersecting";
import { forwardRef, RefObject } from "react";

const About = forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  (_, ref) => {
    useIntersecting(ref as RefObject<HTMLDivElement>);

    return (
      <Section id="about" ref={ref} title="About me">
        <div className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-[#172036] p-5 md:flex-row md:p-10">
          <ContactInformation />
          <div className="flex flex-1 flex-col justify-center gap-4 text-sm leading-relaxed md:text-base">
            <p>
              I am a{" "}
              <span className="font-semibold text-sky-300">
                fullstack developer
              </span>{" "}
              from Montenegro currently living in Serbia who is passionate about
              creating user-friendly web experiences, skilled in{" "}
              <span className="font-semibold text-teal-300">
                React, Vue, Node, Next and TypeScript
              </span>
              , and focusing on building responsive and modern web applications.
            </p>
            <p>
              As a fully employed fullstack developer at a company specializing
              in web applications, I am constantly advancing and refining my
              frontend expertise.
            </p>
            <p>
              I have experience working with the{" "}
              <span className="font-semibold text-violet-300">Scrum</span>{" "}
              methodology and am skilled in using Atlassian tools such as{" "}
              <span className="font-semibold text-violet-300">
                Jira and Sourcetree
              </span>{" "}
              for agile project management.
            </p>
            <p>
              Outside of work, I enjoy playing video games, watching TV shows,
              staying active through working out and cycling, and constantly
              striving for self-improvement. I truly believe that{" "}
              <span className="font-semibold text-amber-300">
                great things come only through discipline
              </span>
              .
            </p>
          </div>
        </div>
      </Section>
    );
  },
);

About.displayName = "About";

export default About;
