"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, FlaskConical } from "lucide-react";
import { SectionTransition } from "@/components/micro/section-transition";

const PUBLICATIONS = [
  {
    status: "PEER-REVIEWED ARTICLE",
    year: "2020",
    title: "An exploration of quintic Hermite splines to solve Burgers’ equation",
    authors: "Shelly Arora, Inderpreet Kaur & Wudneh Tilahun",
    journal: "Arabian Journal of Mathematics, 9, 19–36",
    doi: "10.1007/s40065-019-0237-9",
    href: "https://doi.org/10.1007/s40065-019-0237-9",
    summary:
      "Develops a quintic Hermite spline collocation scheme for solving the nonlinear Burgers’ equation directly, without applying the Hopf–Cole transformation.",
  },
  {
    status: "JOURNAL ARTICLE",
    year: "2026",
    title: "Quintic B-Spline Collocation Method for Solving Burgers’ Equation",
    authors: "Wudneh Tilahun Mengist",
    journal: "Journal of Applied Mathematics, 2026, Article 1202937",
    doi: "10.1155/jama/1202937",
    href: "https://doi.org/10.1155/jama/1202937",
    summary:
      "Presents a quintic B-spline collocation approach with Crank–Nicolson time integration for the one-dimensional nonlinear Burgers’ equation.",
  },
];

const RESEARCH_AREAS = [
  "Spline collocation methods",
  "Nonlinear partial differential equations",
  "Burgers’ equation and numerical solution",
  "Singularly perturbed boundary-value problems",
  "Numerical stability, accuracy and convergence",
];

export function Research() {
  return (
    <SectionTransition id="research" className="relative border-t border-border/40 py-20 sm:py-28">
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
              <FlaskConical className="h-4 w-4" />
            </span>
            <span className="font-mono-meta text-neon">Research & Publications</span>
          </div>
          <h2 className="font-serif-display text-4xl font-bold tracking-tight gradient-text sm:text-5xl">
            Numerical Analysis & Scientific Computing
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            My research focuses on spline-based numerical methods for differential equations,
            with particular interest in nonlinear models, Burgers’ equation and problems
            involving sharp solution layers.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {PUBLICATIONS.map((paper, index) => (
            <motion.article
              key={paper.doi}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="glass-card glass-card-hover flex flex-col gap-4 rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-meta text-[0.62rem] text-neon">{paper.status}</span>
                <span className="font-mono-meta text-xs text-muted-foreground">{paper.year}</span>
              </div>
              <div>
                <h3 className="font-serif-display text-xl font-semibold leading-snug text-foreground">
                  {paper.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{paper.authors}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{paper.summary}</p>
              <div className="mt-auto border-t border-border/40 pt-4">
                <p className="text-xs font-medium text-foreground/80">{paper.journal}</p>
                <p className="mt-1 break-all font-mono-meta text-[0.6rem] text-muted-foreground">DOI: {paper.doi}</p>
                <a
                  href={paper.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neon hover:underline"
                >
                  Read publication <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-5">
          <div className="glass-card rounded-2xl p-6 md:col-span-3">
            <div className="flex items-center gap-2 text-neon">
              <BookOpen className="h-4 w-4" />
              <span className="font-mono-meta text-xs">RESEARCH THEMES</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {RESEARCH_AREAS.map((area) => (
                <span key={area} className="rounded-full border border-border bg-background/50 px-3 py-2 text-xs text-foreground/75">
                  {area}
                </span>
              ))}
            </div>
          </div>
          <a
            href="https://orcid.org/0000-0002-4335-3741"
            target="_blank"
            rel="noreferrer noopener"
            className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 md:col-span-2"
          >
            <span className="font-mono-meta text-xs text-neon">RESEARCHER IDENTIFIER</span>
            <div>
              <p className="mt-3 text-lg font-semibold text-foreground">ORCID Profile</p>
              <p className="mt-1 text-sm text-muted-foreground">0000-0002-4335-3741</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neon">
              View researcher record <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </SectionTransition>
  );
}
