"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const STATS = [
  { value: 250, suffix: "+", label: "Projects", sub: "Delivered Successfully" },
  { value: 50, suffix: "+", label: "Clients", sub: "Across Industries" },
  { value: 8, suffix: "+", label: "Countries", sub: "Global Presence" },
  { value: 99, suffix: "%", label: "Satisfaction", sub: "Client Retention" },
];

function RollingNumber({ target, suffix, isActive }: { target: number; suffix: string; isActive: boolean }) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isActive) return;
    let frame: number;
    const startTime = Date.now();
    const duration = 2500;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(eased * target);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setDisplay(`${target}${suffix}`);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isActive, target, suffix]);

  return <span className="tabular-nums">{display}</span>;
}

export default function Scene8Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section className="relative w-full min-h-screen py-24 md:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] tracking-[0.6em] uppercase text-[#BFC8D8]/50 block mb-5">
            Track Record
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-white">
            Results That Speak
          </h2>
          <div className="w-12 h-[1px] bg-[#4F7DFF]/40 mx-auto mt-6" />
        </motion.div>

        {/* Particle accelerator rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {isInView &&
            Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: 200 + i * 120,
                  height: 200 + i * 120,
                  border: `1px solid rgba(79, 125, 255, ${0.06 - i * 0.01})`,
                }}
                initial={{ rotate: 0, opacity: 0 }}
                animate={{
                  rotate: i % 2 === 0 ? 360 : -360,
                  opacity: [0, 0.5, 0],
                }}
                transition={{
                  rotate: {
                    duration: 20 + i * 10,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  opacity: {
                    duration: 4,
                    delay: i * 0.8,
                    repeat: Infinity,
                    repeatDelay: 2,
                  },
                }}
              >
                {/* Ring accent dots */}
                <div
                  className="absolute w-1 h-1 rounded-full bg-[#4F7DFF]/40"
                  style={{ top: 0, left: "50%", transform: "translateX(-50%)" }}
                />
                <div
                  className="absolute w-[3px] h-[3px] rounded-full bg-[#4F7DFF]/20"
                  style={{ bottom: "20%", right: 0 }}
                />
              </motion.div>
            ))}

          {/* Center energy core */}
          {isInView && (
            <motion.div
              className="absolute w-4 h-4 rounded-full bg-[#4F7DFF]/20"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(79, 125, 255, 0.2)",
                  "0 0 60px rgba(79, 125, 255, 0.5)",
                  "0 0 20px rgba(79, 125, 255, 0.2)",
                ],
                scale: [1, 1.5, 1],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-20 max-w-5xl w-full relative z-10">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.2 * i, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.div
                className="text-5xl md:text-6xl lg:text-7xl font-extralight text-white tracking-wider mb-3"
                style={{ textShadow: "0 0 40px rgba(79, 125, 255, 0.3)" }}
              >
                <RollingNumber target={stat.value} suffix={stat.suffix} isActive={isInView} />
              </motion.div>

              <div className="text-xs tracking-[0.2em] uppercase text-white/80 mb-1">
                {stat.label}
              </div>

              <div className="text-[10px] text-[#BFC8D8]/30 tracking-wider">
                {stat.sub}
              </div>

              <motion.div
                className="w-8 h-[1px] bg-[#4F7DFF]/30 mx-auto mt-4"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 1, delay: 0.3 * i + 0.8 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
