import { DEFAULT_TECH_COLOR, MY_SKILLS, TECH_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const Skills = () => (
  <ul className="flex flex-wrap justify-center gap-3">
    {MY_SKILLS.map(({ text, icon: Icon }) => (
      <li
        key={text}
        className={cn(
          "flex items-center gap-2 rounded-full border px-4 py-2 font-semibold",
          TECH_COLORS[text] ?? DEFAULT_TECH_COLOR,
        )}
      >
        <Icon aria-hidden="true" />
        {text}
      </li>
    ))}
  </ul>
);

export default Skills;
