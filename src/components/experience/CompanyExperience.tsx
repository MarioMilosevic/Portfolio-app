import { DEFAULT_TECH_COLOR, EXPERIENCES, TECH_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type CompanyExperienceProps = {
  exp: (typeof EXPERIENCES)[number];
};

const CompanyExperience = ({ exp }: CompanyExperienceProps) => {
  return (
    <article className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#172036] p-5 md:p-10">
      <header>
        <h3 className="text-2xl font-bold text-slate-50">{exp.companyName}</h3>
        <p className="mt-2 font-semibold text-sky-300">{exp.job}</p>
        <p className="mt-1 text-sm">
          {exp.destination} ·{" "}
          <span className="text-amber-300">
            {exp.startDate} - {exp.endDate}
          </span>
        </p>
      </header>

      <ul aria-label="Technologies" className="flex flex-wrap gap-2">
        {exp.technologies.map((tech) => (
          <li
            key={tech}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold",
              TECH_COLORS[tech] ?? DEFAULT_TECH_COLOR,
            )}
          >
            {tech}
          </li>
        ))}
      </ul>

      <p className="text-sm leading-relaxed md:text-base">{exp.about}</p>

      <div>
        <h4 className="mb-3 text-lg font-bold text-teal-300">
          Key accomplishments
        </h4>
        <ul className="list-disc space-y-2 pl-8 text-sm leading-relaxed marker:text-teal-300 md:pl-11">
          {exp.accomplishments.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default CompanyExperience;
