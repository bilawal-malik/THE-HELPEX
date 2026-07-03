"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useMemo } from "react";
import { AnimatedLetters } from "../ui/AnimatedText";
import GlowingButton from "../ui/GlowingButton";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function Scene10Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [isHovered, setIsHovered] = useState(false);

  const particles = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        angle: (i / 50) * Math.PI * 2,
        radius: 120 + seededRandom(i + 500) * 280,
        delay: seededRandom(i + 600) * 0.4,
        size: 1 + seededRandom(i + 700) * 2,
      })),
    []
  );

  return (
    <section className="scene-section" style={{ minHeight: "100vh" }} ref={ref} id="contact">
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <AnimatedLetters
            text="Let's Build Something"
            className="text-3xl md:text-5xl lg:text-6xl font-light tracking-wider text-white mb-3"
            delay={0.3}
          />
          <AnimatedLetters
            text="Incredible"
            className="text-3xl md:text-5xl lg:text-6xl font-light tracking-wider text-[#4F7DFF]"
            delay={0.6}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <GlowingButton className="text-base tracking-[0.4em] px-12 py-5">
            Get in Touch
          </GlowingButton>
        </motion.div>

        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-[#4F7DFF]"
              style={{ width: p.size, height: p.size, left: "50%", top: "50%" }}
              animate={{
                x: isHovered ? Math.cos(p.angle) * p.radius : 0,
                y: isHovered ? Math.sin(p.angle) * p.radius : 0,
                opacity: isHovered ? [0, 0.8, 0] : 0,
                scale: isHovered ? [0, 1.2, 0] : 0,
              }}
              transition={{ duration: 1.8, delay: p.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
          ))}
        </motion.div>
      </div>

      <motion.footer
        className="absolute bottom-0 left-0 right-0 py-8 px-4 md:px-8"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 0.4 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#4F7DFF]" />
            <span className="text-xs tracking-[0.3em] uppercase text-white/80">THE HELPEX</span>
          </div>

          <div className="flex gap-8">
            {["LinkedIn", "Twitter", "GitHub"].map((link) => (
              <span
                key={link}
                className="text-[10px] tracking-wider text-[#BFC8D8]/50 hover:text-white/80 transition-colors duration-300 cursor-pointer"
              >
                {link}
              </span>
            ))}
          </div>

          <span className="text-[10px] text-[#BFC8D8]/40">
            &copy; 2026 THE HELPEX. All rights reserved.
          </span>
        </div>

        <div className="max-w-6xl mx-auto mt-4 pt-4 border-t border-white/5">
          <span className="text-[10px] text-[#BFC8D8]/30 tracking-wider">Engineering Excellence in Every Line of Code</span>
        </div>
      </motion.footer>
    </section>
  );
}
