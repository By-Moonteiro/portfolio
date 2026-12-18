"use client";

import { motion, easeOut } from "framer-motion";

const pillarKeys = [
  "modularArchitecture",
  "businessRulesAndData",
  "codeQuality",
] as const;

interface PillarCopy {
  tag: string;
  title: string;
  description: string;
}

interface AboutCopy {
  section: {
    eyebrow: string;
    title: string;
  };
  objective: {
    label: string;
    body: string;
  };
  profile: {
    education: string;
    languages: string;
    focus: string;
  };
  pillars: Record<(typeof pillarKeys)[number], PillarCopy>;
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
};

export default function About({ copy }: { copy: AboutCopy }) {
  const profileItems = [
    copy.profile.education,
    copy.profile.languages,
    copy.profile.focus,
  ];

  return (
    <section id="sobre" className="relative z-10 px-6 py-16 sm:py-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 sm:gap-10">
        <div className="flex items-center gap-4">
          <span
            className="whitespace-nowrap font-mono text-sm tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            ✦ {copy.section.eyebrow}
          </span>
          <div
            aria-hidden="true"
            className="h-px flex-1"
            style={{ backgroundColor: "var(--accent)", opacity: 0.4 }}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            <h2
              id="about-title"
              className="font-display text-3xl font-bold leading-tight sm:text-4xl"
              style={{ color: "var(--foreground)" }}
            >
              {copy.section.title}
            </h2>

            <article
              aria-labelledby="about-objective-title"
              className="rounded-sm border p-5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "rgba(255,255,255,0.02)",
              }}
            >
              <h3
                id="about-objective-title"
                className="mb-2 font-mono text-xs uppercase"
                style={{ color: "var(--accent)" }}
              >
                {copy.objective.label}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--foreground-muted)" }}
              >
                {copy.objective.body}
              </p>
            </article>

            <ul className="flex flex-col gap-2 pt-1 font-mono text-xs leading-relaxed">
              {profileItems.map((item) => (
                <li
                  key={item}
                  className="flex min-w-0 items-start gap-2"
                  style={{ color: "var(--foreground-muted)" }}
                >
                  <span aria-hidden="true" style={{ color: "var(--accent)" }}>
                    &gt;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="flex min-w-0 flex-col gap-4 lg:col-span-7"
          >
            {pillarKeys.map((key, index) => {
              const pillar = copy.pillars[key];

              return (
                <motion.article
                  key={key}
                  variants={cardVariants}
                  aria-labelledby={`about-pillar-${key}-title`}
                  className="flex min-w-0 flex-col gap-2 rounded-sm border border-border bg-[rgba(255,255,255,0.02)] p-5 transition-colors duration-200 hover:border-[rgba(167,139,250,0.45)] hover:bg-[rgba(167,139,250,0.035)] motion-reduce:transition-none"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="font-display text-2xl"
                      style={{
                        color: "var(--accent)",
                        opacity: index === 0 ? 1 : index === 1 ? 0.75 : 0.55,
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="text-right font-mono text-[10px] tracking-wider sm:text-xs"
                      style={{ color: "var(--foreground-muted)" }}
                    >
                      {pillar.tag}
                    </span>
                  </div>
                  <h3
                    id={`about-pillar-${key}-title`}
                    className="text-lg font-semibold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--foreground-muted)" }}
                  >
                    {pillar.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
