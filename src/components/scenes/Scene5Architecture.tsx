"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const nodes = [
  { label: "Database", x: "8%", y: "18%", delay: 0, icon: "⬡" },
  { label: "API Gateway", x: "32%", y: "10%", delay: 0.3, icon: "◈" },
  { label: "Auth Service", x: "58%", y: "18%", delay: 0.6, icon: "◇" },
  { label: "Dashboard", x: "82%", y: "10%", delay: 0.9, icon: "▣" },
  { label: "Analytics", x: "22%", y: "72%", delay: 1.2, icon: "◉" },
  { label: "Deploy Pipeline", x: "68%", y: "68%", delay: 1.5, icon: "△" },
];

const connections: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [1, 4], [2, 5], [4, 5], [0, 4], [3, 5],
];

export default function Scene5Architecture() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-12%" });

  return (
    <section className="scene-section" style={{ minHeight: "120vh" }} ref={ref}>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] tracking-[0.6em] uppercase text-[#BFC8D8]/60 block mb-5">How We Build</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-white">
            Software Architecture
          </h2>
        </motion.div>

        <div className="relative w-full max-w-5xl aspect-[2/1] min-h-[400px]">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {connections.map(([a, b], idx) => (
              <motion.line
                key={idx}
                x1={nodes[a].x}
                y1={nodes[a].y}
                x2={nodes[b].x}
                y2={nodes[b].y}
                stroke="#4F7DFF"
                strokeWidth="0.08"
                strokeDasharray="2 2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 0.25 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 2, delay: Math.max(nodes[a].delay, nodes[b].delay) + 0.5 }}
              />
            ))}
          </svg>

          {nodes.map((node) => (
            <motion.div
              key={node.label}
              className="absolute flex flex-col items-center gap-3"
              style={{ left: node.x, top: node.y, transform: "translate(-50%, -50%)" }}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
              transition={{ duration: 0.7, delay: node.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.div
                className="w-10 h-10 rounded-full border border-[#4F7DFF]/30 flex items-center justify-center text-[#4F7DFF] text-xs relative"
                animate={isInView ? {
                  borderColor: ["rgba(79, 125, 255, 0.3)", "rgba(79, 125, 255, 0.6)", "rgba(79, 125, 255, 0.3)"],
                  boxShadow: ["0 0 10px rgba(79, 125, 255, 0.1)", "0 0 20px rgba(79, 125, 255, 0.3)", "0 0 10px rgba(79, 125, 255, 0.1)"],
                } : {}}
                transition={{ duration: 3, repeat: Infinity, delay: node.delay }}
              >
                <span className="text-lg">{node.icon}</span>
              </motion.div>
              <span className="text-[10px] md:text-xs text-[#BFC8D8]/70 tracking-wider whitespace-nowrap">
                {node.label}
              </span>
            </motion.div>
          ))}

          {isInView && nodes.map((node, i) => (
            <motion.div
              key={`pulse-${i}`}
              className="absolute w-6 h-6 rounded-full border border-[#4F7DFF]/20"
              style={{ left: node.x, top: node.y, transform: "translate(-50%, -50%)" }}
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 4, opacity: 0 }}
              transition={{ duration: 3, delay: node.delay + 1.5, repeat: Infinity, repeatDelay: 3 }}
            />
          ))}
        </div>
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(79, 125, 255, 0.03) 0%, transparent 55%)" }}
      />
    </section>
  );
}
