import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 40,
    mass: 0.3,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left"
    >
      <div
        className="h-full w-full"
        style={{
          background: "linear-gradient(90deg, var(--color-brand), var(--color-accent))",
        }}
      />
    </motion.div>
  );
}
