import { ExternalLink, GraduationCap } from "lucide-react";
import {
  developmentCourses,
  featuredCertificates,
} from "@/components/sections/development/data";
import type { DevelopmentCopy } from "./types";

function DevelopmentCardFooter({
  left,
  right,
  highlightRight = false,
}: Readonly<{
  left: string;
  right: string;
  highlightRight?: boolean;
}>) {
  return (
    <footer className="mt-auto flex items-center justify-between gap-3 border-t border-border/30 pt-3 font-mono text-xs">
      <span className="min-w-0 text-foreground-muted">{left}</span>
      <span
        className={`shrink-0 ${
          highlightRight ? "font-medium text-accent" : "text-foreground-muted"
        }`}
      >
        {right}
      </span>
    </footer>
  );
}

export default function DevelopmentCards({
  copy,
}: Readonly<{
  copy: Pick<DevelopmentCopy, "education" | "learning" | "certifications">;
}>) {
  const cardStyle = {
    backgroundColor: "rgba(255,255,255,0.02)",
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <article
        aria-labelledby="development-education-title"
        className="flex h-full min-w-0 flex-col justify-between gap-6 rounded-sm border border-border p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-accent/50"
        style={cardStyle}
      >
        <div className="flex flex-col gap-4">
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
            style={{ borderColor: "var(--border)" }}
          >
            <span
              className="font-mono text-xs font-bold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              {copy.education.category}
            </span>
            <span
              className="shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] font-medium uppercase"
              style={{
                borderColor: "rgba(167,139,250,0.3)",
                backgroundColor: "rgba(167,139,250,0.1)",
                color: "var(--accent)",
              }}
            >
              {copy.education.status}
            </span>
          </div>
          <h3
            id="development-education-title"
            className="text-xl font-bold"
            style={{ color: "var(--foreground)" }}
          >
            {copy.education.course}
          </h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--foreground-muted)" }}
          >
            {copy.education.description}
          </p>
          <div
            className="grid grid-cols-2 gap-3 border-t pt-3"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex min-w-0 flex-col gap-1">
              <span
                className="font-mono text-[10px] tracking-wide"
                style={{ color: "var(--foreground-muted)" }}
              >
                {copy.education.institutionLabel}
              </span>
              <span
                className="flex min-w-0 items-center gap-1.5 text-xs font-medium"
                style={{ color: "var(--foreground)" }}
              >
                <GraduationCap
                  aria-hidden="true"
                  className="size-3.5 shrink-0"
                  style={{ color: "var(--accent)" }}
                />
                <span className="truncate">{copy.education.institution}</span>
              </span>
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <span
                className="font-mono text-[10px] tracking-wide"
                style={{ color: "var(--foreground-muted)" }}
              >
                {copy.education.degreeTypeLabel}
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: "var(--foreground)" }}
              >
                {copy.education.degreeType}
              </span>
            </div>
          </div>
        </div>
        <DevelopmentCardFooter
          left={copy.education.footerStatus}
          right={copy.education.institution}
        />
      </article>

      <article
        aria-labelledby="development-learning-title"
        className="flex h-full min-w-0 flex-col justify-between gap-6 rounded-sm border border-border p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-accent/50"
        style={cardStyle}
      >
        <div className="flex flex-col gap-4">
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
            style={{ borderColor: "var(--border)" }}
          >
            <span
              className="font-mono text-xs font-bold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              {copy.learning.category}
            </span>
            <span
              className="rounded-sm border px-2 py-1 font-mono text-[10px]"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground-muted)",
              }}
            >
              {copy.learning.status}
            </span>
          </div>
          <h3
            id="development-learning-title"
            className="text-xl font-bold"
            style={{ color: "var(--foreground)" }}
          >
            {copy.learning.title}
          </h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--foreground-muted)" }}
          >
            {copy.learning.description}
          </p>
          <ul className="flex flex-col gap-2.5">
            {developmentCourses.map((course) => (
              <li
                key={course.id}
                className="flex min-w-0 flex-col gap-2 rounded-sm border p-3"
                style={{
                  borderColor:
                    course.status === "inProgress"
                      ? "rgba(167,139,250,0.35)"
                      : "var(--border)",
                  borderStyle: course.status === "planned" ? "dashed" : "solid",
                  backgroundColor: "rgba(255,255,255,0.02)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-semibold"
                    style={{
                      backgroundColor: "rgba(167,139,250,0.12)",
                      color: "var(--accent)",
                    }}
                  >
                    {copy.learning.courses[course.id].status}
                  </span>
                  <span
                    className="shrink-0 font-mono text-[10px]"
                    style={{ color: "var(--foreground-muted)" }}
                  >
                    {copy.learning.provider}
                  </span>
                </div>
                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--foreground)" }}
                >
                  {copy.learning.courses[course.id].title}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <DevelopmentCardFooter
          left={copy.learning.footerLabel}
          right={copy.learning.footerValue}
          highlightRight
        />
      </article>

      <article
        aria-labelledby="development-certifications-title"
        className="flex h-full min-w-0 flex-col justify-between gap-6 rounded-sm border border-border p-6 transition-colors duration-200 motion-reduce:transition-none hover:border-accent/50"
        style={cardStyle}
      >
        <div className="flex flex-col gap-4">
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b pb-2"
            style={{ borderColor: "var(--border)" }}
          >
            <span
              className="font-mono text-xs font-bold tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              {copy.certifications.category}
            </span>
            <span
              className="rounded-sm border px-2 py-1 font-mono text-[10px]"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground-muted)",
              }}
            >
              {copy.certifications.count}
            </span>
          </div>
          <h3
            id="development-certifications-title"
            className="text-xl font-bold"
            style={{ color: "var(--foreground)" }}
          >
            {copy.certifications.title}
          </h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--foreground-muted)" }}
          >
            {copy.certifications.description}
          </p>
          <ul className="flex flex-col gap-2.5">
            {featuredCertificates.map((certificate) => (
              <li key={certificate.id}>
                <a
                  href={certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 flex-col gap-2 rounded-sm border border-border p-3 transition-colors duration-200 motion-reduce:transition-none hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.02)",
                  }}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-sm px-1.5 py-0.5 font-mono text-[10px]"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.06)",
                        color: "var(--foreground-muted)",
                      }}
                    >
                      {copy.certifications.completed}
                    </span>
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: "var(--foreground-muted)" }}
                    >
                      {copy.certifications.provider}
                    </span>
                  </span>
                  <span className="flex items-start justify-between gap-2">
                    <span
                      className="min-w-0 text-xs font-medium"
                      style={{ color: "var(--foreground)" }}
                    >
                      {copy.certifications.certificates[certificate.id].title}
                    </span>
                    <ExternalLink
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0"
                      style={{ color: "var(--foreground)", opacity: 0.75 }}
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <DevelopmentCardFooter
          left={copy.certifications.footerLabel}
          right={copy.certifications.provider}
          highlightRight
        />
      </article>
    </div>
  );
}
