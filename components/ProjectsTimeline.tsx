"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Rocket } from "lucide-react";
import { projects } from "@/lib/data";
import { repoUrls } from "@/lib/aws-data";
import TechIcon from "./TechIcon";
import LearningResources from "./LearningResources";
import TimelineSpine from "./TimelineSpine";

export default function ProjectsTimeline() {
  return (
    <section id="projects" className="section-pad">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Selected Work
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-secondary dark:text-white sm:text-4xl">
            ☁️ AWS Cloud & DevOps Projects
          </h2>
          <p className="mt-4 text-sm text-ink-soft dark:text-slate-400">
            Hands-on projects in cloud infrastructure, Kubernetes, GitOps, CI/CD automation, containerization and observability.
          </p>
        </motion.div>

        <div className="mx-auto max-w-3xl">
          <TimelineSpine>
            <div className="space-y-14">
              {projects.map((project, i) => {
                return (
                  <div key={project.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.55, delay: (i % 4) * 0.05 }}
                      whileHover={{ y: -4 }}
                      className="relative pl-12"
                    >
                      <span
                        className="absolute left-0 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-surface bg-secondary text-white shadow-glow dark:border-surface-dark dark:bg-primary"
                      >
                        <Rocket className="h-3.5 w-3.5" />
                      </span>

                      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-shadow hover:shadow-cardHover dark:border-slate-700 dark:bg-surface-cardDark">
                        <div
                          className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary to-primary/80 ${
                            project.image ? "h-52 sm:h-60" : "h-44"
                          }`}
                        >
                          {project.image ? (
                            <>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={project.image.src}
                                alt={project.image.alt}
                                loading="lazy"
                                decoding="async"
                                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/10 to-transparent" />
                            </>
                          ) : (
                            <>
                              <div className="bg-grid absolute inset-0 opacity-30" />
                              <p className="relative z-10 px-6 text-center font-display text-xl font-semibold text-white">
                                {project.name}
                              </p>
                            </>
                          )}
                          <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                            ☁️ AWS Project
                          </span>
                          {project.featured && (
                            <span className="absolute right-4 top-4 rounded-full bg-aws/90 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                              Flagship project
                            </span>
                          )}
                        </div>

                        <div className="p-7">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display text-xl font-semibold text-secondary dark:text-white">
                              {project.name}
                            </h3>
                            <div className="flex items-center gap-2">
                              {project.status && (
                                <span className="rounded-full border border-aws/30 bg-aws/10 px-2.5 py-0.5 text-[11px] font-medium text-aws">
                                  {project.status}
                                </span>
                              )}
                              {project.period && (
                                <span className="font-mono text-xs text-ink-faint">
                                  {project.period}
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                            {project.summary}
                          </p>

                          <ul className="mt-4 space-y-1.5">
                            {project.bullets.map((b) => (
                              <li
                                key={b}
                                className="flex gap-2 text-sm text-ink-soft dark:text-slate-400"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                                {b}
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <motion.span
                                key={tech}
                                whileHover={{ y: -2, scale: 1.04 }}
                                className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-surface px-3 py-1 text-xs font-medium text-ink-soft dark:border-slate-700 dark:bg-surface-dark dark:text-slate-300"
                              >
                                <TechIcon name={tech} />
                                {tech}
                              </motion.span>
                            ))}
                          </div>

                          {(project.github || project.demo) && (
                            <div className="mt-6 flex gap-3">
                              {project.github && (
                                <a
                                  href={project.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-xs font-medium text-white hover:bg-primary dark:bg-primary"
                                >
                                  <Github className="h-3.5 w-3.5" />
                                  Code
                                </a>
                              )}
                              {project.demo && (
                                <a
                                  href={project.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-ink-soft hover:border-primary/50 hover:text-primary dark:border-slate-600 dark:text-slate-300"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                  Live Demo
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </TimelineSpine>

          <div className="mt-14">
            <LearningResources />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mt-14 flex justify-center"
          >
            <a
              href={repoUrls.allRepositories}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-medium text-white shadow-glow transition-colors hover:bg-primary dark:bg-primary dark:hover:bg-primary-light"
            >
              <Github className="h-4 w-4" />
              View All Projects on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
