import { motion } from "motion/react";
import { Database, Sparkles, ShieldCheck, BarChart3 } from "lucide-react";

const nodes = [
  { key: "source", label: "Raw Sources", icon: Database, x: 40, y: 90 },
  { key: "transform", label: "Transform", icon: Sparkles, x: 240, y: 30 },
  { key: "quality", label: "Quality Checks", icon: ShieldCheck, x: 440, y: 90 },
  { key: "insight", label: "Dashboards", icon: BarChart3, x: 640, y: 30 },
];

const path = "M 40 90 C 130 90, 150 30, 240 30 S 350 90, 440 90 S 550 30, 640 30";

export default function PipelineDiagram() {
  return (
    <div className="relative mx-auto w-full max-w-[720px]">
      <svg
        viewBox="0 0 680 130"
        className="w-full overflow-visible"
        role="img"
        aria-label="Animated diagram: raw sources flow through transform and quality checks into dashboards"
      >
        <path
          d={path}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <motion.path
          d={path}
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="10 14"
          animate={{ strokeDashoffset: [0, -48] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
        />

        {nodes.map((node, i) => {
          const Icon = node.icon;
          return (
            <g key={node.key} transform={`translate(${node.x - 24} ${node.y - 24})`}>
              <motion.rect
                width="48"
                height="48"
                rx="14"
                fill="var(--color-bg-raised)"
                stroke="var(--color-border)"
                strokeWidth="1.5"
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15, ease: "easeOut" }}
              />
              <motion.g
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15 + 0.1 }}
              >
                <Icon
                  x={12}
                  y={12}
                  width={24}
                  height={24}
                  color="var(--color-brand)"
                  strokeWidth={1.75}
                />
              </motion.g>
              <motion.text
                x={24}
                y={68}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fill="var(--color-fg-muted)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15 + 0.15 }}
              >
                {node.label}
              </motion.text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
