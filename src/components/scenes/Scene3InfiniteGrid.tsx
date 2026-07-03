"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const words = [
  { text: "Web Applications", accent: false },
  { text: "Enterprise Systems", accent: true },
  { text: "AI Automation", accent: false },
  { text: "Cloud Infrastructure", accent: true },
  { text: "UI Engineering", accent: false },
];

export default function Scene3InfiniteGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section className="scene-section" style={{ height: "130vh" }} ref={ref}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-12 md:gap-16 px-4 z-10">
        <motion.span
          className="text-[10px] tracking-[0.6em] uppercase text-[#BFC8D8]/60 block mb-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        >
          Our Capabilities
        </motion.span>

        {words.map((word, i) => (
          <motion.div
            key={word.text}
            className="text-3xl md:text-5xl lg:text-7xl font-light tracking-wider text-center"
            initial={{
              opacity: 0,
              x: i % 2 === 0 ? -100 : 100,
              filter: "blur(12px)",
            }}
            animate={
              isInView
                ? { opacity: 1, x: 0, filter: "blur(0px)" }
                : { opacity: 0, x: i % 2 === 0 ? -100 : 100, filter: "blur(12px)" }
            }
            transition={{
              duration: 1.2,
              delay: 0.15 * i,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <span className={word.accent ? "text-[#4F7DFF]" : "text-white"} style={word.accent ? { textShadow: "0 0 30px rgba(79, 125, 255, 0.4)" } : {}}>
              {word.text}
            </span>
          </motion.div>
        ))}
      </div>

      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(79, 125, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(79, 125, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          perspective: "600px",
          transform: "rotateX(65deg) translateY(-30%)",
          transformOrigin: "center center",
        }}
      />

      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(79, 125, 255, 0.04) 0%, transparent 50%)" }}
        animate={isInView ? { opacity: [0.3, 0.7, 0.3] } : { opacity: 0 }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </section>
  );
}
