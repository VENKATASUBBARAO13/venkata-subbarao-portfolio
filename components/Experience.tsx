"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Briefcase, CalendarDays, ExternalLink, Hash, X, ZoomIn } from "lucide-react";
import { experience } from "@/lib/data";
import TimelineSpine from "./TimelineSpine";

// Natural size of the certificate image in /public/certificates/.
const CERT_WIDTH = 2576;
const CERT_HEIGHT = 1823;

export default function Experience() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  // Escape to close + lock page scroll while the lightbox is open.
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, closeLightbox]);

  // One internship today; the layout reads from the first entry.
  const item = experience[0];
  if (!item) return null;
  const cert = item.certificate;

  return (
    <section id="experience" className="section-pad bg-white/60 dark:bg-secondary-light/10">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Experience
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-secondary dark:text-white sm:text-4xl">
            Internship Experience
          </h2>
          <p className="mt-4 text-sm text-ink-soft dark:text-slate-400">
            A one-month hands-on AWS internship — internship experience, not full-time employment.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Internship card, on the same timeline rail used elsewhere */}
          <TimelineSpine>
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="relative pl-12"
            >
              <span className="absolute left-0 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-surface bg-primary text-white shadow-glow dark:border-surface-dark">
                <Briefcase className="h-3.5 w-3.5" />
              </span>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition-shadow hover:shadow-cardHover dark:border-slate-700 dark:bg-surface-cardDark sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-aws/30 bg-aws/10 px-2.5 py-0.5 text-[11px] font-medium text-aws">
                    {item.type}
                  </span>
                  <span className="rounded-full bg-primary/5 px-2.5 py-0.5 text-[11px] font-medium text-primary dark:bg-primary/10">
                    {item.duration}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-secondary dark:text-white">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">{item.organization}</p>

                <dl className="mt-4 grid gap-2 text-xs text-ink-soft dark:text-slate-400 sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                    <dt className="sr-only">Dates</dt>
                    <dd>{item.dateRange}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                    <dt className="sr-only">Certificate issued</dt>
                    <dd>Certificate issued {cert.issued}</dd>
                  </div>
                  <div className="flex items-center gap-2 sm:col-span-2">
                    <Hash className="h-3.5 w-3.5 shrink-0 text-ink-faint" />
                    <dt className="sr-only">Certificate ID</dt>
                    <dd className="break-all font-mono">{cert.certificateId}</dd>
                  </div>
                </dl>

                <p className="mt-5 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                  {item.summary}
                </p>

                <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
                  Hands-on focus
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-soft dark:bg-surface-dark dark:text-slate-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </TimelineSpine>

          {/* Certificate preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-700 dark:bg-surface-cardDark"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
              {cert.title}
            </p>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open the internship completion certificate in a larger view"
              className="group relative mt-3 block w-full overflow-hidden rounded-xl border border-slate-200 bg-surface shadow-sm dark:border-slate-700 dark:bg-surface-dark"
              style={{ aspectRatio: `${CERT_WIDTH} / ${CERT_HEIGHT}` }}
            >
              <Image
                src={cert.image}
                alt={cert.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-secondary/0 opacity-0 transition-all duration-200 group-hover:bg-secondary/35 group-hover:opacity-100 group-focus-visible:bg-secondary/35 group-focus-visible:opacity-100">
                <span className="flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-medium text-secondary shadow-card">
                  <ZoomIn className="h-3.5 w-3.5" />
                  Click to enlarge
                </span>
              </span>
            </button>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-medium text-white transition-transform duration-200 hover:scale-[1.03] hover:bg-primary dark:bg-primary"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                View Certificate
              </button>
              <a
                href={cert.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-ink-soft hover:border-primary/50 hover:text-primary dark:border-slate-600 dark:text-slate-300"
              >
                Open image
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-secondary/80 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Internship completion certificate"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-full w-full max-w-6xl flex-col items-center"
            >
              <button
                type="button"
                autoFocus
                onClick={closeLightbox}
                aria-label="Close certificate view"
                className="absolute -top-1 right-0 z-10 flex h-9 w-9 -translate-y-full items-center justify-center rounded-full bg-white/90 text-secondary shadow-card hover:bg-white sm:-right-2"
              >
                <X className="h-4 w-4" />
              </button>

              <Image
                src={cert.image}
                alt={cert.alt}
                width={CERT_WIDTH}
                height={CERT_HEIGHT}
                sizes="100vw"
                className="h-auto max-h-[80vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
              />
              <p className="mt-3 text-center text-xs text-white/80">
                {cert.title} · issued {cert.issued} · ID {cert.certificateId}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
