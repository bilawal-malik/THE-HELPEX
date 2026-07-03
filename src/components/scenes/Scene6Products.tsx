"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const PRODUCTS = [
  {
    name: "Nexus Platform",
    category: "Enterprise Suite",
    description: "Unified enterprise management dashboard.",
    tech: ["React", "Go", "Kubernetes", "GraphQL"],
    dashboard: {
      stats: [
        { label: "Users", value: "12.4K" },
        { label: "Revenue", value: "$840K" },
        { label: "Growth", value: "+34%" },
      ],
      bars: [65, 80, 45, 90, 55, 75, 85],
    },
  },
  {
    name: "CloudForge",
    category: "DevOps",
    description: "Infrastructure-as-code automation platform.",
    tech: ["Rust", "Terraform", "AWS", "Docker"],
    dashboard: {
      stats: [
        { label: "Deploys", value: "8.2K" },
        { label: "Uptime", value: "99.99%" },
        { label: "Speed", value: "1.2s" },
      ],
      bars: [90, 70, 85, 60, 95, 75, 80],
    },
  },
  {
    name: "DataPulse",
    category: "Analytics",
    description: "Real-time business intelligence engine.",
    tech: ["Python", "ClickHouse", "Spark", "React"],
    dashboard: {
      stats: [
        { label: "Events", value: "2.1M" },
        { label: "Queries", value: "<50ms" },
        { label: "Sources", value: "120+" },
      ],
      bars: [40, 65, 80, 55, 70, 90, 60],
    },
  },
  {
    name: "AutoFlow",
    category: "Automation",
    description: "Workflow orchestration and task automation.",
    tech: ["TypeScript", "Node.js", "Redis", "PostgreSQL"],
    dashboard: {
      stats: [
        { label: "Workflows", value: "1.5K" },
        { label: "Tasks/Day", value: "340K" },
        { label: "Saved", value: "12K hrs" },
      ],
      bars: [75, 50, 85, 70, 60, 80, 95],
    },
  },
];

function MiniDashboard({ dashboard, isActive }: { dashboard: (typeof PRODUCTS)[number]["dashboard"]; isActive: boolean }) {
  return (
    <div className="w-full mt-4 space-y-3">
      {/* Stats row */}
      <div className="flex gap-3">
        {dashboard.stats.map((s) => (
          <div key={s.label} className="flex-1">
            <div className="text-[10px] text-[#BFC8D8]/40 tracking-wider">{s.label}</div>
            <motion.div
              className="text-sm font-light text-white"
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {s.value}
            </motion.div>
          </div>
        ))}
      </div>

      {/* Mini bar chart */}
      <div className="flex items-end gap-[3px] h-8">
        {dashboard.bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-[#4F7DFF]/20 rounded-t-[1px] relative overflow-hidden"
            initial={{ height: 0 }}
            animate={isActive ? { height: `${h}%` } : { height: 0 }}
            transition={{ duration: 0.6, delay: 0.05 * i, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.div
              className="absolute bottom-0 left-0 right-0 bg-[#4F7DFF]/50 rounded-t-[1px]"
              initial={{ height: 0 }}
              animate={isActive ? { height: "100%" } : { height: 0 }}
              transition={{ duration: 0.8, delay: 0.05 * i + 0.3 }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ProductCube({ product, index, isExpanded, onToggle }: {
  product: (typeof PRODUCTS)[number];
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      className="relative cursor-pointer"
      initial={{ opacity: 0, y: 60, rotateY: index % 2 === 0 ? 10 : -10 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.9, delay: 0.15 * index, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={onToggle}
    >
      <motion.div
        className="glass-panel overflow-hidden relative"
        animate={{
          scale: isExpanded ? 1.02 : 1,
          borderColor: isExpanded ? "rgba(79, 125, 255, 0.3)" : "rgba(255, 255, 255, 0.05)",
        }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        whileHover={{ scale: 1.01 }}
      >
        {/* Holographic shimmer */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={
            isExpanded
              ? {
                  background: [
                    "linear-gradient(135deg, rgba(79,125,255,0.05) 0%, transparent 50%, rgba(125,167,255,0.03) 100%)",
                    "linear-gradient(135deg, rgba(125,167,255,0.03) 0%, transparent 50%, rgba(79,125,255,0.05) 100%)",
                    "linear-gradient(135deg, rgba(79,125,255,0.05) 0%, transparent 50%, rgba(125,167,255,0.03) 100%)",
                  ],
                }
              : {}
          }
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Scan line effect */}
        {isExpanded && (
          <motion.div
            className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4F7DFF]/30 to-transparent pointer-events-none"
            initial={{ top: 0, opacity: 0 }}
            animate={{ top: "100%", opacity: [0, 0.8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        )}

        <div className="p-8 md:p-10 relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <motion.div
                className="w-2 h-2 rounded-full bg-[#4F7DFF]"
                animate={
                  isExpanded
                    ? { boxShadow: "0 0 10px rgba(79, 125, 255, 0.6)" }
                    : { boxShadow: "0 0 0px rgba(79, 125, 255, 0)" }
                }
              />
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#4F7DFF]/70">
                {product.category}
              </span>
            </div>

            <motion.div
              className="text-[10px] text-[#BFC8D8]/30 tracking-wider"
              animate={{ opacity: isExpanded ? 1 : 0.5 }}
            >
              {isExpanded ? "[ CLOSE ]" : "[ EXPAND ]"}
            </motion.div>
          </div>

          <h3 className="text-xl md:text-2xl font-light text-white tracking-wide mb-2">
            {product.name}
          </h3>

          <p className="text-sm text-[#BFC8D8]/50 leading-relaxed">
            {product.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mt-4">
            {product.tech.map((t) => (
              <span
                key={t}
                className="text-[9px] tracking-wider px-2 py-1 border border-white/5 text-[#BFC8D8]/40 rounded-[2px]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Mini dashboard - visible when expanded */}
          <motion.div
            initial={false}
            animate={{
              height: isExpanded ? "auto" : 0,
              opacity: isExpanded ? 1 : 0,
            }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <MiniDashboard dashboard={product.dashboard} isActive={isExpanded} />
          </motion.div>
        </div>

        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-4 h-[1px] bg-[#4F7DFF]/30" />
        <div className="absolute top-0 left-0 w-[1px] h-4 bg-[#4F7DFF]/30" />
        <div className="absolute bottom-0 right-0 w-4 h-[1px] bg-[#4F7DFF]/30" />
        <div className="absolute bottom-0 right-0 w-[1px] h-4 bg-[#4F7DFF]/30" />
      </motion.div>
    </motion.div>
  );
}

export default function Scene6Products() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="relative w-full min-h-screen py-24 md:py-32" ref={ref}>
      <div className="absolute inset-0 flex flex-col items-center px-4 md:px-8 z-10">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] tracking-[0.6em] uppercase text-[#BFC8D8]/50 block mb-5">
            Our Products
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-white">
            Products
          </h2>
          <div className="w-12 h-[1px] bg-[#4F7DFF]/40 mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl w-full">
          {PRODUCTS.map((product, i) => (
            <ProductCube
              key={product.name}
              product={product}
              index={i}
              isExpanded={expandedIndex === i}
              onToggle={() => setExpandedIndex(expandedIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
