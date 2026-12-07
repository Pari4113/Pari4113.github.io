import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "../data/resume";

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4 });

  return (
    <ol ref={containerRef} className="relative border-l border-[var(--color-border)] pl-8">
      <motion.span
        style={{ scaleY }}
        className="absolute -left-px top-0 h-full w-px origin-top"
        aria-hidden="true"
      >
        <span
          className="block h-full w-full"
          style={{ background: "linear-gradient(180deg, var(--color-brand), var(--color-accent))" }}
        />
      </motion.span>

      {experience.map((role, i) => (
        <motion.li
          key={role.role}
          className="mb-12 last:mb-0"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
        >
          <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-brand)]" />
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-lg font-semibold">{role.role}</h3>
            <span className="font-mono text-xs text-[var(--color-fg-muted)]">{role.period}</span>
          </div>
          <p className="mt-0.5 text-sm font-medium text-[var(--color-brand)]">{role.org}</p>
          <ul className="mt-3 space-y-2">
            {role.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--color-fg-muted)]" />
                {bullet}
              </li>
            ))}
          </ul>
        </motion.li>
      ))}
    </ol>
  );
}
