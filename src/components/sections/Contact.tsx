"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Copy, Download, Mail, Send } from "lucide-react";
import { motion, easeOut } from "framer-motion";
import { useState } from "react";

interface ContactProps {
  title: string;
  heading: string;
  subheading: string;
  availability: string;
  copyEmail: string;
  emailCopied: string;
  emailCopyFailed: string;
  sendEmail: string;
  downloadCV: string;
}

const emailAddress = "wagner@moonteiro.com.br";

export default function Contact({
  title,
  heading,
  subheading,
  availability,
  copyEmail,
  emailCopied,
  emailCopyFailed,
  sendEmail,
  downloadCV,
}: ContactProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2200);
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="relative z-10 px-6 py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-8 sm:gap-10">
        <div className="flex items-center gap-4">
          <span
            className="whitespace-nowrap font-mono text-sm tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            ✦ {title}
          </span>
          <div
            aria-hidden="true"
            className="h-px flex-1"
            style={{ backgroundColor: "var(--accent)", opacity: 0.4 }}
          />
        </div>

        <motion.div
          className="relative overflow-hidden rounded-sm border p-6 sm:p-8 lg:p-16"
          style={{
            borderColor: "var(--border)",
            background:
              "radial-gradient(ellipse at 92% 8%, rgba(167,139,250,0.12), transparent 42%), rgba(255,255,255,0.025)",
            boxShadow: "0 0 36px rgba(167,139,250,0.055)",
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 size-64 rounded-full opacity-40 blur-[100px]"
            style={{ backgroundColor: "var(--accent-glow)" }}
          />

          <div className="relative z-10 flex max-w-3xl flex-col gap-6">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: easeOut },
                },
              }}
              className="font-mono text-[11px] uppercase tracking-wider sm:text-xs"
              style={{ color: "var(--accent)" }}
            >
              {availability}
            </motion.div>

            <motion.h2
              id="contact-title"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: easeOut },
                },
              }}
              className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
              style={{ color: "var(--foreground)" }}
            >
              {heading}
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: easeOut },
                },
              }}
              className="max-w-2xl text-sm leading-relaxed sm:text-base"
              style={{ color: "var(--foreground-muted)" }}
            >
              {subheading}
            </motion.p>

            <div className="flex max-w-xl flex-col gap-2 pt-2 sm:flex-row sm:items-stretch">
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: easeOut },
                  },
                }}
                className="group grid min-h-12 min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-sm border border-border bg-black/30 px-4 py-3 text-left font-mono text-xs text-foreground transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:text-sm"
              >
                <Mail
                  aria-hidden="true"
                  className="row-span-2 size-4 shrink-0 text-accent sm:row-span-1"
                />
                <span className="min-w-0 break-all">{emailAddress}</span>
                <span
                  aria-live="polite"
                  className="col-start-2 flex items-center justify-end gap-1.5 text-right font-mono text-[10px] uppercase tracking-wide text-foreground-muted sm:col-start-3"
                >
                  <Copy aria-hidden="true" className="size-3 shrink-0" />
                  <span>
                    {copyState === "copied"
                      ? emailCopied
                      : copyState === "failed"
                        ? emailCopyFailed
                        : copyEmail}
                  </span>
                </span>
              </motion.button>

              <motion.a
                href={`mailto:${emailAddress}`}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: easeOut },
                  },
                }}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-sm border border-accent bg-accent px-5 py-3 font-mono text-xs font-semibold uppercase text-[#0a0a0a] transition-all duration-200 hover:bg-[rgba(167,139,250,0.2)] hover:text-foreground hover:shadow-[0_0_20px_rgba(167,139,250,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none sm:text-sm"
                style={{
                  borderColor: "var(--accent)",
                }}
              >
                <Send aria-hidden="true" className="size-4" />
                <span>{sendEmail}</span>
              </motion.a>
            </div>

            <div
              className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-4 font-mono text-xs uppercase"
              style={{
                borderColor: "var(--border)",
                color: "var(--foreground-muted)",
              }}
            >
              <a
                href="https://github.com/By-Moonteiro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-8 items-center gap-2 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <FaGithub aria-hidden="true" size={15} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/moonteiro/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-8 items-center gap-2 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <FaLinkedin aria-hidden="true" size={15} />
                LinkedIn
              </a>
              <a
                href="/wagner_monteiro_cv.pdf"
                download
                className="inline-flex min-h-8 items-center gap-2 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Download aria-hidden="true" size={15} />
                {downloadCV}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
