"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const STEPS = [
  {
    label: "Discover",
    description: "Deep-dive into your vision, goals, and technical landscape.",
    icon: "01",
    stream: ["Requirements", "Stakeholders", "Audit", "Analysis"],
  },
  {
    label: "Design",
    description: "Craft elegant architectures and intuitive interfaces.",
    icon: "02",
    stream: ["Wireframes", "Systems", "Prototypes", "Review"],
  },
  {
    label: "Develop",
    description: "Build with precision using modern engineering practices.",
    icon: "03",
    stream: ["Sprints", "Code Review", "Testing", "CI/CD"],
  },
  {
    label: "Deploy",
    description: "Ship with confidence through automated pipelines.",
    icon: "04",
    stream: ["Staging", "Monitor", "Launch", "Verify"],
  },
  {
    label: "Scale",
    description: "Evolve your system as your business grows.",
    icon: "05",
    stream: ["Optimize", "Expand", "Automate", "Evolve"],
  },
];

export default function Scene7Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="relative w-full min-h-screen py-24 md:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 flex flex-col items-center px-4 md:px-8 z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] tracking-[0.6em] uppercase text-[#BFC8D8]/50 block mb-5">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-white">
            From Vision to Reality
          </h2>
          <div className="w-12 h-[1px] bg-[#4F7DFF]/40 mx-auto mt-6" />
        </motion.div>

        {/* Tunnel lines - background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Top tunnel line */}
          <motion.div
            className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4F7DFF]/15 to-transparent"
            style={{ top: "15%" }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          {/* Bottom tunnel line */}
          <motion.div
            className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4F7DFF]/15 to-transparent"
            style={{ top: "85%" }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 2, delay: 0.7 }}
          />

          {/* Vertical scan lines */}
          {isInView &&
            Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#4F7DFF]/8 to-transparent"
                style={{ left: `${15 + i * 14}%` }}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 0.4 }}
                transition={{ duration: 1.5, delay: 0.3 + i * 0.15 }}
              />
            ))}
        </div>

        {/* Steps */}
        <div className="relative w-full max-w-5xl">
          {/* Central connecting line */}
          <motion.div
            className="absolute left-6 md:left-1/2 md:-translate-x-[0.5px] top-0 bottom-0 w-[1px]"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            style={{
              background:
                "linear-gradient(to bottom, transparent, #4F7DFF40, #4F7DFF60, #4F7DFF40, transparent)",
              transformOrigin: "top",
            }}
          />

          {STEPS.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={step.label}
                className={`relative flex items-start gap-6 md:gap-12 mb-24 last:mb-0 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.15 * i,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                {/* Content */}
                <div className={`flex-1 pl-12 md:pl-0 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                  <div className="inline-block">
                    <div
                      className={`flex items-center gap-3 mb-3 ${
                        isLeft ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      <span className="text-xs font-mono text-[#4F7DFF]/60 tracking-wider">
                        {step.icon}
                      </span>
                      <div className="w-6 h-[1px] bg-[#4F7DFF]/30" />
                    </div>

                    <h3 className="text-2xl md:text-3xl font-light text-white tracking-wider mb-2">
                      {step.label}
                    </h3>

                    <p className="text-sm text-[#BFC8D8]/50 leading-relaxed max-w-xs">
                      {step.description}
                    </p>

                    {/* Data stream keywords */}
                    <motion.div
                      className={`flex flex-wrap gap-2 mt-4 ${isLeft ? "md:justify-end" : "md:justify-start"}`}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 * i + 0.5 }}
                    >
                      {step.stream.map((word, j) => (
                        <motion.span
                          key={word}
                          className="text-[9px] tracking-wider px-2 py-1 border border-[#4F7DFF]/10 text-[#4F7DFF]/40 rounded-[2px]"
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * j + 0.3 * i + 0.6 }}
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.div>
                  </div>
                </div>

                {/* Checkpoint node */}
                <motion.div
                  className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 * i + 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <div className="relative">
                    {/* Outer ring */}
                    <motion.div
                      className="w-12 h-12 rounded-full border border-[#4F7DFF]/30 flex items-center justify-center relative"
                      animate={{
                        borderColor: [
                          "rgba(79, 125, 255, 0.3)",
                          "rgba(79, 125, 255, 0.6)",
                          "rgba(79, 125, 255, 0.3)",
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    >
                      {/* Inner glow */}
                      <motion.div
                        className="w-3 h-3 rounded-full bg-[#4F7DFF]"
                        animate={{
                          boxShadow: [
                            "0 0 10px rgba(79, 125, 255, 0.5)",
                            "0 0 25px rgba(79, 125, 255, 0.8)",
                            "0 0 10px rgba(79, 125, 255, 0.5)",
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      />
                    </motion.div>

                    {/* Energy wave pulse */}
                    <motion.div
                      className="absolute inset-0 rounded-full border border-[#4F7DFF]/20"
                      animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: i * 0.8, ease: "easeOut" }}
                    />

                    {/* Second wave */}
                    <motion.div
                      className="absolute inset-0 rounded-full border border-[#4F7DFF]/10"
                      animate={{ scale: [1, 3], opacity: [0.3, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: i * 0.8 + 1, ease: "easeOut" }}
                    />

                    {/* Orbiting data particles */}
                    {isInView &&
                      Array.from({ length: 3 }).map((_, j) => (
                        <motion.div
                          key={j}
                          className="absolute w-[3px] h-[3px] rounded-full bg-[#4F7DFF]/60"
                          style={{ top: "50%", left: "50%" }}
                          animate={{
                            rotate: 360,
                            x: Math.cos((j * Math.PI * 2) / 3) * 28 - 1.5,
                            y: Math.sin((j * Math.PI * 2) / 3) * 28 - 1.5,
                          }}
                          transition={{
                            rotate: { duration: 4 + j, repeat: Infinity, ease: "linear" },
                            x: {},
                            y: {},
                          }}
                        />
                      ))}
                  </div>
                </motion.div>

                {/* Empty spacer for the other side */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Background energy waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {isInView &&
          Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute left-1/2 -translate-x-1/2 rounded-full border border-[#4F7DFF]/5"
              style={{
                width: 300 + i * 200,
                height: 300 + i * 200,
                top: "50%",
                marginTop: -(150 + i * 100),
              }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0, 0.3, 0] }}
              transition={{
                duration: 6,
                delay: i * 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
      </div>
    </section>
  );
}
