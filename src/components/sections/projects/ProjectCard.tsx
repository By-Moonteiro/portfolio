"use client";

import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Link } from "@/i18n/routing";
import { motion, easeOut } from "framer-motion";
import ProjectPreview from "./ProjectPreview";
import type { Project, ProjectSectionCopy } from "./types";

interface Props {
  project: Project;
  index: number;
  actions: ProjectSectionCopy["actions"];
  previewCopy: ProjectSectionCopy["preview"];
  technologies: string;
  doneLabel: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut, staggerChildren: 0.25 },
  },
};

export default function ProjectCard({
  project,
  index,
  actions,
  previewCopy,
  technologies,
  doneLabel,
}: Props) {
  const previewOrder = index % 2 === 0 ? "lg:order-2" : "lg:order-1";
  const informationOrder = index % 2 === 0 ? "lg:order-1" : "lg:order-2";
  const identityOrder = index % 2 === 0 ? "order-2" : "order-1";
  const statusOrder = index % 2 === 0 ? "order-1" : "order-2";
  const visibleHighlights =
    project.slug === "ecommerce"
      ? project.highlights
      : project.highlights.slice(0, 3);

  return (
    <motion.article
      variants={cardVariants}
      aria-labelledby={`${project.slug}-title`}
      className="grid min-w-0 grid-cols-1 gap-6 rounded-sm p-4 transition-all duration-300 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-8"
      style={{
        border: "1px solid var(--border)",
        borderLeft: "2px solid var(--accent)",
        backgroundColor: "rgba(255,255,255,0.02)",
      }}
      whileHover={{
        scale: 1.01,
        backgroundColor: "rgba(167,139,250,0.04)",
        boxShadow: "0 0 30px rgba(167,139,250,0.06)",
      }}
    >
      <div
        className="order-0 col-span-1 flex min-w-0 flex-wrap items-center justify-between gap-3 border-b pb-3 lg:col-span-12"
        style={{ borderColor: "var(--border)" }}
      >
        <div
          className={`flex min-w-0 flex-wrap items-center gap-2 ${identityOrder}`}
        >
          <span
            className="border px-2 py-0.5 font-mono text-[11px] font-semibold"
            style={{
              borderColor: "rgba(167,139,250,0.4)",
              color: "var(--accent)",
              backgroundColor: "rgba(167,139,250,0.08)",
            }}
          >
            {project.number}
          </span>
          <span
            className="font-mono text-[11px]"
            style={{ color: "var(--foreground-muted)" }}
          >
            {project.category}
          </span>
        </div>
        <div
          className={`flex shrink-0 items-center gap-2 sm:gap-3 ${statusOrder}`}
        >
          <span
            className="font-mono text-[11px]"
            style={{
              color:
                project.status === "WIP"
                  ? "var(--accent)"
                  : "var(--foreground-muted)",
            }}
          >
            {project.status === "WIP" ? "● WIP" : `✓ ${doneLabel}`}
          </span>
          <span
            className="font-mono text-[11px]"
            style={{ color: "var(--foreground-muted)" }}
          >
            {project.year}
          </span>
        </div>
      </div>

      <div className={`order-1 min-w-0 lg:col-span-6 ${previewOrder}`}>
        <ProjectPreview project={project} copy={previewCopy} />
      </div>

      <div
        className={`order-2 flex min-w-0 flex-col justify-between gap-6 ${informationOrder} lg:col-span-6`}
      >
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex min-w-0 flex-col gap-3">
            <span
              className="self-start border px-2 py-1 font-mono text-[10px]"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground-muted)",
                backgroundColor: "rgba(255,255,255,0.02)",
              }}
            >
              {project.typeLabel}
            </span>
            <h3
              id={`${project.slug}-title`}
              className="font-display text-2xl sm:text-3xl"
              style={{ color: "var(--foreground)" }}
            >
              {project.title}
            </h3>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "var(--foreground-muted)" }}
            >
              {project.description}
            </p>
          </div>

          <ul className="flex flex-col gap-2 text-sm leading-relaxed">
            {visibleHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex min-w-0 items-start gap-2.5"
                style={{ color: "var(--foreground-muted)" }}
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0"
                  style={{ color: "var(--accent)" }}
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <ul
            aria-label={technologies}
            className="flex flex-wrap gap-2 pt-1"
          >
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="rounded-sm border px-2.5 py-1 font-mono text-[10px] sm:text-[11px]"
                style={{
                  color: "var(--foreground-muted)",
                  borderColor: "var(--border)",
                  backgroundColor: "rgba(255,255,255,0.02)",
                }}
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex flex-wrap gap-2">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border px-3 py-2 font-mono text-xs transition-colors duration-200 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                }}
              >
                <FaGithub aria-hidden="true" size={14} />
                <span>{actions.repository}</span>
                <ExternalLink aria-hidden="true" size={12} />
              </a>
            )}
            {project.documentationUrl && (
              <a
                href={project.documentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-sm border px-3 py-2 font-mono text-xs transition-colors duration-200 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--foreground)",
                }}
              >
                <ExternalLink aria-hidden="true" size={14} />
                <span>{actions.documentation}</span>
              </a>
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            aria-label={`${actions.details}: ${project.title}`}
            className="group inline-flex min-h-10 items-center gap-1.5 py-2 font-mono text-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            style={{ color: "var(--accent)" }}
          >
            <span>{actions.details}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
