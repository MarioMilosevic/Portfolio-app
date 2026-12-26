import Section from "@/components/others/Section";
import { useIntersecting } from "@/hooks/useIntersecting";
import { RECOMMENDATIONS } from "@/lib/constants";
import { forwardRef, RefObject } from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const Recommendations = forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>((_, ref) => {
  useIntersecting(ref as RefObject<HTMLDivElement>);

  return (
    <Section
      id="recommendations"
      ref={ref}
      className="invisible"
      title="Recommendations"
    >
      <div className="flex flex-col gap-8">
        {RECOMMENDATIONS.map(
          ({ image, fullName, role, text, github, linkedin, instagram }) => {
            const socials = [
              { label: "GitHub", href: github, Icon: FaGithub },
              { label: "LinkedIn", href: linkedin, Icon: FaLinkedin },
              { label: "Instagram", href: instagram, Icon: FaInstagram },
            ];

            return (
              <figure
                key={fullName}
                className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-[#172036] p-5 md:p-8"
              >
                <blockquote className="text-sm leading-relaxed md:text-base">
                  <span
                    aria-hidden="true"
                    className="block h-8 text-5xl leading-none text-sky-300"
                  >
                    “
                  </span>
                  <p>{text}</p>
                </blockquote>

                <figcaption className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="size-16 shrink-0 rounded-full border-2 border-sky-300 object-cover"
                    />
                    <div>
                      <p className="font-semibold text-slate-50">{fullName}</p>
                      <p className="text-sm text-sky-300">{role}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {socials.map(
                      ({ label, href, Icon }) =>
                        href && (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${fullName} – ${label}`}
                            className="flex size-11 items-center justify-center rounded-full border border-white/20 transition hover:border-sky-300 hover:text-sky-300"
                          >
                            <Icon size={20} />
                          </a>
                        ),
                    )}
                  </div>
                </figcaption>
              </figure>
            );
          },
        )}
      </div>
    </Section>
  );
});

Recommendations.displayName = "Recommendations";

export default Recommendations;
