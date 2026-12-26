import Section from "@/components/others/Section";
import {
  DEFAULT_TECH_COLOR,
  PERSONAL_PROJECTS,
  TECH_COLORS,
} from "@/lib/constants";
import { useIntersecting } from "@/hooks/useIntersecting";
import { cn } from "@/lib/utils";
import { forwardRef, RefObject } from "react";

type ProjectCardProps = {
  project: (typeof PERSONAL_PROJECTS)[number];
  reversed: boolean;
};

const ProjectCard = ({ project, reversed }: ProjectCardProps) => {
  const {
    mainIcon: MainIcon,
    title,
    createdAt,
    description,
    imagePath,
    code,
    liveDemo,
    projectIcons,
  } = project;

  return (
    <article className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#172036] p-5 md:p-8">
      <header
        className={cn(
          reversed && "md:flex md:flex-col md:items-end md:text-right",
        )}
      >
        <h3 className="flex items-center gap-3 text-xl font-bold text-slate-50">
          <MainIcon aria-hidden="true" className="shrink-0 text-sky-300" />
          {title}
        </h3>
        <p className="mt-2 text-sm text-amber-300">{createdAt}</p>
      </header>

      <div
        className={cn(
          "flex flex-col gap-6 md:flex-row md:items-center",
          reversed && "md:flex-row-reverse",
        )}
      >
        <img
          src={imagePath}
          alt={title}
          loading="lazy"
          className="w-full rounded-2xl md:w-1/2 md:shrink-0"
        />
        <p className="text-sm leading-relaxed md:flex-1">{description}</p>
      </div>

      <ul
        aria-label="Technologies"
        className={cn("flex flex-wrap gap-2", reversed && "md:justify-end")}
      >
        {projectIcons.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
              TECH_COLORS[text] ?? DEFAULT_TECH_COLOR,
            )}
          >
            <Icon aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>

      <div
        className={cn(
          "flex flex-wrap gap-3 text-sm font-semibold",
          reversed && "md:justify-end",
        )}
      >
        <a
          href={liveDemo}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-sky-300 px-5 py-3 text-slate-900 hover:bg-sky-200"
        >
          Live demo
        </a>
        <a
          href={code}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/20 px-5 py-3 hover:border-sky-300"
        >
          Code
        </a>
      </div>
    </article>
  );
};

const Projects = forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  (_, ref) => {
    useIntersecting(ref as RefObject<HTMLDivElement>);

    return (
      <Section
        id="projects"
        ref={ref}
        title="Projects"
        className="invisible flex flex-col gap-8"
      >
        {PERSONAL_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            reversed={index % 2 !== 0}
          />
        ))}
      </Section>
    );
  },
);

Projects.displayName = "Projects";

export default Projects;
