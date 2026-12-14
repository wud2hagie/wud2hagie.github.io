"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpenCheck,
  GraduationCap,
  MonitorPlay,
  Presentation,
  Video,
} from "lucide-react";
import { SectionTransition } from "@/components/micro/section-transition";

const COURSES = [
  {
    title: "Numerical Analysis",
    description:
      "Numerical approximation, interpolation, numerical differentiation and integration, methods for differential equations, and error analysis.",
    tags: ["Approximation", "Numerical methods", "MATLAB / Python"],
  },
  {
    title: "Calculus",
    description:
      "Limits, continuity, differentiation, integration and applications that connect mathematical theory with quantitative problems.",
    tags: ["Limits", "Differentiation", "Integration"],
  },
  {
    title: "Differential Equations",
    description:
      "Analytical and computational approaches to ordinary and partial differential equations and their mathematical models.",
    tags: ["ODEs", "PDEs", "Mathematical modelling"],
  },
  {
    title: "Number Theory & Foundational Mathematics",
    description:
      "Undergraduate mathematical topics that develop logical reasoning, proof skills and a strong conceptual foundation.",
    tags: ["Proof", "Problem solving", "Mathematical reasoning"],
  },
];

const INITIATIVES: {
  icon: typeof MonitorPlay;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}[] = [
  {
    icon: MonitorPlay,
    title: "Digital and blended learning",
    description:
      "Developing digital course resources and structured learning experiences using learning-management systems, including Open edX and Moodle.",
  },
  {
    icon: Video,
    title: "The Hybrid Math Hub",
    description:
      "Creating educational video content and learning resources to make mathematical ideas more approachable and support independent study.",
    href: "https://www.youtube.com/@hybridmathhub",
    linkLabel: "Visit YouTube channel",
  },
  {
    icon: Presentation,
    title: "Faculty development",
    description:
      "Contributing to digital learning and teaching capacity building, including work connected with the Interactive Digital Learning & Teaching programme at Debre Tabor University.",
  },
  {
    icon: BookOpenCheck,
    title: "AI-supported mathematics education",
    description:
      "Exploring intelligent tutoring, adaptive feedback, mathematical reasoning and responsible AI use through the two-part Mathematics in the Age of AI seminar series.",
    href: "https://math-age-of-ai-kkqf.zai-ai.site/",
    linkLabel: "Explore seminar series",
  },
];

export function Teaching() {
  return (
    <SectionTransition id="teaching" className="relative border-t border-border/40 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 mesh-bg opacity-30" />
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
            <span className="font-mono-meta text-neon">Teaching & Educational Technology</span>
          </div>
          <h2 className="font-serif-display text-4xl font-bold tracking-tight gradient-text sm:text-5xl">
            Mathematics Teaching, Designed for Understanding
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            My teaching brings mathematical foundations together with computational practice,
            digital learning resources and opportunities for students to develop independent
            mathematical reasoning.
          </p>
        </motion.div>

        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <BookOpenCheck className="h-4 w-4 text-neon" />
            <h3 className="font-serif-display text-xl font-semibold text-foreground">Teaching areas</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {COURSES.map((course, index) => (
              <motion.article
                key={course.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="glass-card rounded-xl p-5"
              >
                <h4 className="font-semibold text-foreground">{course.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {course.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-border bg-background/50 px-2.5 py-1 text-[0.65rem] text-foreground/70">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <MonitorPlay className="h-4 w-4 text-neon" />
            <h3 className="font-serif-display text-xl font-semibold text-foreground">Educational technology & initiatives</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {INITIATIVES.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="glass-card glass-card-hover rounded-xl p-6"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neon/10 text-neon">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h4 className="mt-4 font-semibold text-foreground">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  {item.href && (
                    <a href={item.href} target="_blank" rel="noreferrer noopener" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neon hover:underline">
                      {item.linkLabel} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </SectionTransition>
  );
}
