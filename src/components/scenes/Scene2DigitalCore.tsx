"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AnimatedLetters } from "../ui/AnimatedText";
import GlowingButton from "../ui/GlowingButton";

export default function Scene2DigitalCore() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section className="scene-section" style={{ height: "130vh" }} ref={ref}>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <AnimatedLetters
            text="Engineering Software"
            className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wider text-white mb-3"
            delay={0.4}
          />
          <AnimatedLetters
            text="Beyond Expectations"
            className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wider text-[#4F7DFF]"
            delay={0.7}
          />
        </motion.div>

        <motion.div
          className="flex gap-6 mt-14"
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <GlowingButton href="#contact">Start a Project</GlowingButton>
          <GlowingButton href="#services">Our Services</GlowingButton>
        </motion.div>

        <motion.div
          className="absolute bottom-16 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.4 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#BFC8D8]">Scroll to explore</span>
          <motion.div
            className="w-[1px] h-10 bg-gradient-to-b from-[#4F7DFF] to-transparent"
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(79, 125, 255, 0.06) 0%, transparent 55%)" }}
        animate={isInView ? { opacity: [0.3, 0.8, 0.3] } : { opacity: 0 }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {isInView && (
        <>
          <motion.div
            className="absolute top-1/4 left-1/4 w-[1px] h-20 bg-gradient-to-b from-transparent via-[#4F7DFF]/20 to-transparent"
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 0.5, scaleY: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
          />
          <motion.div
            className="absolute bottom-1/3 right-1/4 w-20 h-[1px] bg-gradient-to-r from-transparent via-[#4F7DFF]/20 to-transparent"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 0.5, scaleX: 1 }}
            transition={{ duration: 1.5, delay: 1.3 }}
          />
        </>
      )}
    </section>
  );
}
