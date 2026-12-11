"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { kubernetesPractice, terraformPractice } from "@/lib/aws-data";
import TechIcon from "./TechIcon";

/** Practice repositories, shown below the project showcase (moved from the former AWS Cloud Projects section). */
export default function LearningResources() {
  return (
    <>
        {/* Secondary resources — intentionally lighter than the project cards */}
        {[terraformPractice, kubernetesPractice].map((resource, i) => (
        <motion.div
          key={resource.github}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.08 }}
          className={`mx-auto ${i === 0 ? "mt-6" : "mt-4"} flex max-w-3xl flex-col gap-3 rounded-xl border border-slate-200 bg-white/70 p-5 dark:border-slate-700 dark:bg-surface-cardDark/70 sm:flex-row sm:items-center sm:justify-between`}
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
              Learning resource
            </p>
            <h3 className="mt-1 flex items-center gap-2 font-display text-sm font-semibold text-secondary dark:text-white">
              <TechIcon name={resource.tags[0]} />
              {resource.name}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft dark:text-slate-400">
              {resource.summary}
            </p>
          </div>
          <a
            href={resource.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-slate-300 px-4 py-2 text-xs font-medium text-ink-soft hover:border-primary/50 hover:text-primary dark:border-slate-600 dark:text-slate-300 sm:self-auto"
          >
            <Github className="h-3.5 w-3.5" />
            View repository
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
        ))}
    </>
  );
}
