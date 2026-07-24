"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { experience, emptyExperienceMessage } from "@/data/experience";
import type { ExperienceEntry } from "@/data/experience";

function getTechIcon(tech: string) {
  const color = "#61afef";
  const commonStyle = { width: 14, height: 14, viewBox: "0 0 24 24", fill: color };
  switch (tech) {
    case "JavaScript":
      return (
        <svg {...commonStyle}>
          <path d="M0 0h24v24H0V0zm22.034 18.28c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.26.54-1.71 1.08-1.144 1.296-1.054 3.928.256 4.785 1.034 1.275 2.659 1.626 3.288 1.71.54.705.729 1.065.443 1.74-.27.57-1.094.81-1.71.705-1.329-.401-1.964-1.365-2.234-2.49l-1.545.36c.046 1.26.48 2.31 1.364 3.016.97.75 2.276 1.065 3.608.585.285-.105.54-.18.78-.24.226.51.48.975.811 1.38.701.87 1.615 1.484 2.703 1.713.819.195 1.665.195 2.479-.06 1.064-.345 1.947-1.08 2.52-2.237.58-1.17.705-2.55.48-4.185zM14.221 9.24h2.58c.18 0 .33.15.33.33v2.64c0 .18-.15.33-.33.33h-2.58c-.18 0-.33-.15-.33-.33V9.57c0-.18.15-.33.33-.33z" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg {...commonStyle}>
          <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-3.741.484c-.226 0-.443.017-.653.05a2.16 2.16 0 0 0-.56.156c-.161.095-.302.226-.421.39a1.028 1.028 0 0 0-.156.54c0 .204.052.39.157.555.105.167.253.32.446.45.193.13.43.26.716.39.286.13.617.267.993.41.59.227 1.095.48 1.515.76.42.28.765.608 1.032.985.267.376.4.838.4 1.384 0 .657-.18 1.198-.544 1.624-.364.425-.9.735-1.606.93a7.565 7.565 0 0 1-2.227.324c-.329 0-.662-.017-.998-.053a4.51 4.51 0 0 1-.928-.164 2.284 2.284 0 0 1-.672-.304 1.263 1.263 0 0 1-.42-.456c-.104-.182-.16-.384-.16-.607 0-.47.166-.87.496-1.194.33-.323.8-.576 1.407-.763.33-.1.676-.18 1.037-.244.361-.06.731-.09 1.11-.09.195 0 .39.006.585.018.195.012.37.036.527.073l-.351.54c-.06.067-.122.123-.19.168-.065.044-.16.066-.282.066a.958.958 0 0 1-.458-.11c-.15-.075-.283-.18-.396-.314a1.54 1.54 0 0 0-.278-.356 5.553 5.553 0 0 0-.34-.354c-.145-.138-.347-.26-.607-.368a2.17 2.17 0 0 0-1.08-.2c-.36.026-.672.108-.93.244a1.34 1.34 0 0 0-.58.535c-.097.215-.132.465-.106.75.024.266.104.516.24.747.138.23.323.434.557.61.234.177.515.327.845.45.328.12.693.218 1.092.294.09.396.15.69.177.88.03.2.04.39.04.57 0 .21-.02.398-.063.566a.98.98 0 0 1-.18.414c-.127.178-.31.33-.55.46-.237.13-.542.24-.912.327-.37.088-.807.13-1.308.13-.21 0-.414-.012-.612-.035a2.23 2.23 0 0 1-.578-.1 1.1 1.1 0 0 1-.39-.183.51.51 0 0 1-.153-.29c0-.114.04-.22.123-.32.08-.1.226-.2.435-.288.21-.09.505-.174.888-.248.38-.075.866-.122 1.458-.142.196-.006.438-.01.725-.01z" />
        </svg>
      );
    case "React":
      return (
        <svg {...commonStyle}>
          <path d="M12 10.11c1.03 0 1.87.84 1.87 1.89 0 1-.84 1.85-1.87 1.85S10.13 13 10.13 12c0-1.05.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7-.52-.59-1.03-1.23-1.51-1.9a22 22 0 0 1-2.4-.36c-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86.27.06.57.11.88.16l-.3-.51m6.54-.76l.81-1.5-.81-1.5c-.3-.54-.6-1.07-.9-1.6C13.35 7.2 12.6 5.6 12 4c-1.3 3.6-1.9 6.4-2.1 7.6 1.4.7 3 .37 4.62-.15M12 16.8c-.24-.74-.46-1.47-.66-2.18-.2-.7-.36-1.35-.48-1.94-.65.23-1.35.47-2.1.73l.35.66c.7-.3 1.35-.57 1.92-.8.57-.22 1.05-.41 1.44-.55.39-.14.58-.22.58-.22 1.2.36 1.76 1.99 1.22 4.38 1.3-1.17 2.18-2.38 2.64-3.13m-3.32-1.9l.35.66c.7-.3 1.35-.57 1.92-.8.57-.22 1.05-.41 1.44-.55.39-.14.58-.22.58-.22-1.74.52-2.98 2.67-2.29 4.77l.29-.51c-.52-.09-1.01-.2-1.47-.32-.46-.12-.9-.24-1.3-.36-.6.1-1.15.22-1.64.34l.09-.03m7.65.34c.46-.12.9-.24 1.3-.36.47-.1.9-.2 1.3-.3l.29.51c.69 1.49-1.85 4.98-4.62 5.1.63-.75 1.08-1.62 1.29-2.54l.03-.19c.13.04.26.07.4.11m1.61-6.67c-.11.29-.22.58-.29.86.27.06.57.11.88.16l-.3-.51-.29-.51zm-1.77 2.13c.24.74.46 1.47.66 2.18.2.7.36 1.35.48 1.93.65-.23 1.35-.47 2.1-.73l-.35-.66c-.7.3-1.35.57-1.92.8-.57.22-1.05.41-1.44.55-.39.14-.58.22-.58.22-1.2-.36-1.76-1.99-1.22-4.38l.35-.66c.52.09 1.01.2 1.47.32.46.12.9.24 1.3.36l.03-.03z" />
        </svg>
      );
    case "Next.js":
      return (
        <svg {...commonStyle}>
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18.5c-4.687 0-8.5-3.813-8.5-8.5S7.313 3.5 12 3.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z" />
        </svg>
      );
    case "Node.js":
      return (
        <svg {...commonStyle}>
          <path d="M12 21.985c-.275 0-.532-.074-.772-.222l-2.439-1.448c-.365-.203-.182-.277-.072-.314.393-.163.472-.202 1.004-.502.056-.032.129-.018.185.017l1.87 1.12c.074.036.167.036.222 0l7.319-4.237c.074-.036.111-.11.111-.184V6.921c0-.09-.037-.153-.111-.187l-7.319-4.237c-.074-.036-.166-.036-.222 0L4.076 6.728c-.074.037-.111.11-.111.187v10.457c0 .09.037.154.111.184l2.184 1.265c1.526.854 2.536-.182 2.536-.89V7.071c0-.111.09-.22.221-.22h1.108c.111 0 .222.11.222.221v10.357c0 1.276-.958 2.608-2.597 2.22l-2.439-1.448c-.11-.074-.275-.037-.386.074-.11.11-.074.295.037.386l2.438 1.448c1.536.854 3.264.809 4.822-.107l7.319-4.237c.11-.074.222-.037.295.074.074.11.037.294-.074.367l-7.319 4.237c-.926.539-1.995.809-3.108.809-.736 0-1.487-.11-2.184-.332l-2.439-1.447c-.11-.074-.222-.037-.294.074-.11.11-.074.294.037.386l2.438 1.447c1.755 1.061 3.876 1.061 5.631 0 .482-.274.958-.442 1.45-.478-1.075-1.048-1.657-2.426-1.657-3.897 0-.619.103-1.227.31-1.81l-6.39-3.736c-.073-.037-.165-.037-.218.001L2.736 12.37c-.074.037-.111.11-.111.184v3.703c0 .09.037.154.111.184l1.87 1.067c1.001.587 2.054.87 3.108.87h.003" />
        </svg>
      );
    case "Python":
      return (
        <svg {...commonStyle}>
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-.333 4.167c.554 0 .993.126 1.312.378.32.252.48.599.48 1.041h-1.71c0-.32-.1-.557-.302-.71-.203-.155-.487-.232-.853-.232-.262 0-.558.044-.887.132-.33.088-.622.215-.876.38l-.33 3.267c.345.132.71.227 1.098.283.387.056.77.084 1.149.084 1.21 0 2.142-.273 2.8-.817.657-.545.986-1.32.986-2.327h-1.71c0 .82-.194 1.39-.583 1.713-.388.323-.986.485-1.793.485-.28 0-.56-.04-.84-.12-.28-.08-.52-.2-.72-.36l.17-1.617h2.04zm3.333 0h3.084c.554 0 .993.126 1.312.378.32.252.48.599.48 1.041h-1.71c0-.32-.1-.557-.302-.71-.203-.155-.487-.232-.853-.232-.262 0-.558.044-.887.132-.33.088-.622.215-.876.38l-.33 3.267c.345.132.71.227 1.098.283.387.056.77.084 1.149.084 1.21 0 2.142-.273 2.8-.817.657-.545.986-1.32.986-2.327h-1.71c0 .82-.194 1.39-.583 1.713-.388.323-.986.485-1.793.485-.28 0-.56-.04-.84-.12-.28-.08-.52-.2-.72-.36l.17-1.617h2.04z" />
        </svg>
      );
    case "PostgreSQL":
    case "MongoDB":
      return (
        <svg {...commonStyle}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg {...commonStyle}>
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.18 1.3.74 1.84 1.5C13.25 11.25 14 13 12 14c-2.67 0-4.33-1.33-5-4 1 1.33 2.17 1.83 3.5 1.5.76-.18 1.3-.74 1.84-1.5C10.09 9.1 9 10.5 12 12.5c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.18-1.3-.74-1.84-1.5C11.3 7.78 10.5 6.5 12 6z" />
        </svg>
      );
    default:
      return (
        <svg {...commonStyle}>
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
        </svg>
      );
  }
}

function ExperienceCodeBlock({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-[#1e1e2e] font-mono text-sm">
      {/* Tab bar */}
      <div className="flex items-center border-b border-[#333] bg-[#252535] px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="ml-4 text-xs text-[#888]">{entry.id}.js</span>
      </div>

      {/* Code content */}
      <div className="p-4">
        <pre className="overflow-x-auto text-sm leading-relaxed">
          <code>
            <span className="text-[#c678dd]">const</span>{" "}
            <span className="text-[#e5c07b]">experience</span>{" "}
            <span className="text-[#abb2bf]">=</span>{" "}
            <span className="text-[#61afef]">{`{`}</span>
            {"\n"}
            <span className="text-[#e06c75]">  title</span>
            <span className="text-[#abb2bf]">:</span>{" "}
            <span className="text-[#98c379]">"{entry.title}"</span>
            {","}
            {"\n"}
            <span className="text-[#e06c75]">  company</span>
            <span className="text-[#abb2bf]">:</span>{" "}
            <span className="text-[#98c379]">"{entry.company}"</span>
            {","}
            {"\n"}
            <span className="text-[#e06c75]">  location</span>
            <span className="text-[#abb2bf]">:</span>{" "}
            <span className="text-[#98c379]">"Remote"</span>
            {","}
            {"\n"}
            <span className="text-[#e06c75]">  from</span>
            <span className="text-[#abb2bf]">:</span>{" "}
            <span className="text-[#98c379]">"{entry.from}"</span>
            {","}
            {"\n"}
            <span className="text-[#e06c75]">  to</span>
            <span className="text-[#abb2bf]">:</span>{" "}
            <span className="text-[#98c379]">
              "{entry.to || "Present"}"
            </span>
            {","}
            {"\n"}
            <span className="text-[#61afef]">{`}`}</span>
          </code>
        </pre>
      </div>

      {/* Summary */}
      <div className="border-t border-[#333] bg-[#252535] p-4">
        <p className="text-sm leading-relaxed text-[#abb2bf]">
          {entry.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {entry.stack.map((tech) => {
            const icon = getTechIcon(tech);
            return (
              <Badge
                key={tech}
                variant="secondary"
                className="flex items-center gap-2 bg-[#333] px-3 py-1.5 text-[#98c379] hover:bg-[#444]"
              >
                {icon}
                <span>{tech}</span>
              </Badge>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ExperienceEditor() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeJob, setActiveJob] = useState<string | null>(null);

  useEffect(() => {
    // GSAP animation will be added in the animation pass
  }, []);

  useEffect(() => {
    if (experience.length > 0 && !activeJob) {
      setActiveJob(experience[0].id);
    }
  }, [activeJob]);

  const hasExperience = experience.length > 0;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-t border-border py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've Worked"
          description={
            hasExperience
              ? "Click through the tabs to explore my professional experience."
              : emptyExperienceMessage
          }
        />

        {!hasExperience ? (
          <Card className="flex flex-col items-center gap-4 p-12 text-center">
            <Briefcase className="h-12 w-12 text-muted-foreground" />
            <p className="text-lg font-medium text-foreground">
              {emptyExperienceMessage}
            </p>
            <p className="max-w-md text-sm text-muted-foreground">
              In the meantime, check out my Projects section to see what I've
              been building.
            </p>
          </Card>
        ) : (
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* Tab strip */}
            <div className="flex shrink-0 flex-row gap-2 overflow-x-auto lg:flex-col">
              {experience.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => setActiveJob(entry.id)}
                  className={`whitespace-nowrap rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-all ${
                    activeJob === entry.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  <span className="font-mono text-xs opacity-60">
                    {entry.id}
                  </span>
                  <span className="ml-2">{entry.company}</span>
                </button>
              ))}
            </div>

            {/* Code block */}
            <div className="min-w-0 flex-1">
              {experience
                .filter((e) => e.id === activeJob)
                .map((entry) => (
                  <ExperienceCodeBlock key={entry.id} entry={entry} />
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}