"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/section-heading";
import { SKILL_GROUPS, TOOLS } from "@/data";

const card = "rounded-2xl border border-white/10 bg-ink-raised p-6";
const chip =
  "rounded-lg border border-white/10 bg-ink px-3.5 py-2 font-mono text-sm text-[#ececec]/80 transition hover:border-accent hover:text-accent";

function Block({ label, items, delay = 0, className = "" }: { label: string; items: string[]; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={`${card} ${className}`}
    >
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((s) => (
          <li key={s} className={chip}>
            {s}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="px-6 pb-24 pt-20 sm:px-10 md:pb-32 md:pt-28 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="04" label="Skills">
          Skills & tools yang saya pakai sehari-hari.
        </SectionHeading>

        <div className="grid gap-5 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, i) => (
            <Block key={g.label} label={g.label} items={g.items} delay={i * 0.08} />
          ))}
          <Block label="Tools" items={TOOLS} delay={SKILL_GROUPS.length * 0.08} />
        </div>
      </div>
    </section>
  );
}
