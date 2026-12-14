"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  GraduationCap,
  BookOpenCheck,
} from "lucide-react";
import { SectionTransition } from "@/components/micro/section-transition";

const SEMINARS = [
  {
    number: "01",
    title: "Mathematical Foundations of Artificial Intelligence",
    theme: "MATHEMATICS · COMPUTATION · AI",
    description:
      "A rigorous exploration of the mathematical ideas behind modern artificial intelligence, from linear algebra, calculus, probability and optimization to neural networks, attention and scientific applications.",
    topics: [
      "Linear algebra and transformations",
      "Calculus and optimization",
      "Probability and statistical learning",
      "Neural networks and transformers",
      "Scientific and mathematical applications",
    ],
    icon: BrainCircuit,
    slides: "45-slide seminar",
  },
  {
    number: "02",
    title: "AI and Machine Learning in Transforming Mathematics Education",
    theme: "TEACHING · LEARNING · RESPONSIBLE AI",
    description:
      "An evidence-informed examination of intelligent tutoring, adaptive feedback, mathematical reasoning, assessment integrity and responsible AI implementation in Ethiopian higher education.",
    topics: [
      "Intelligent tutoring and learner modelling",
      "Adaptive feedback and personalization",
      "Proof, modelling and mathematical reasoning",
      "Assessment, integrity and responsible AI",
      "A research and implementation pathway for DTU",
    ],
    icon: BookOpenCheck,
    slides: "47-slide seminar",
  },
];

export function Seminars() {
  return (
    <SectionTransition
      id="seminars"
      className="relative border-t border-border/40 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 mesh-bg opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon/10 text-neon">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="font-mono-meta text-neon">Academic Seminar Series</span>
          </div>
          <h2 className="font-serif-display text-4xl font-bold tracking-tight gradient-text sm:text-5xl">
            Mathematics in the Age of AI
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            A connected two-part academic seminar series: first, the mathematics
            that powers artificial intelligence; then, the ways AI is reshaping
            mathematics teaching, learning and research.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {SEMINARS.map((seminar, index) => {
            const Icon = seminar.icon;
            return (
              <motion.article
                key={seminar.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card glass-card-hover flex flex-col gap-5 rounded-2xl p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono-meta text-neon">
                    SEMINAR {seminar.number}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neon/10 text-neon">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <div>
                  <p className="font-mono-meta text-[0.6rem] text-muted-foreground">
                    {seminar.theme}
                  </p>
                  <h3 className="mt-3 font-serif-display text-2xl font-semibold leading-snug text-foreground">
                    {seminar.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {seminar.description}
                </p>

                <div className="flex-1">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground/80">
                    Core themes
                  </p>
                  <ul className="space-y-2">
                    {seminar.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2 text-sm text-foreground/75"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/40 pt-4">
                  <span className="text-xs text-muted-foreground">
                    {seminar.slides}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/5 px-3 py-1.5 text-xs font-semibold text-neon">
                    Final academic review in progress
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-xl border border-border/50 bg-background/40 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-foreground">
              Presented by Wudneh Tilahun Mengist, MSc
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Lecturer · Department of Mathematics · Debre Tabor University, Ethiopia
            </p>
          </div>
          <a
            href="mailto:wudneh.tilahun@dbtu.edu.et?subject=Mathematics%20in%20the%20Age%20of%20AI"
            className="inline-flex items-center gap-2 text-sm font-semibold text-neon transition-colors hover:text-foreground"
          >
            Academic enquiries <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Presentation links and downloadable versions will be published after
          final content, reference, equation and accessibility checks are complete.
        </p>
      </div>
    </SectionTransition>
  );
}
