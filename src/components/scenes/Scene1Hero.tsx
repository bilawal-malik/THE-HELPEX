"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Phase = "dark" | "dot" | "gathering" | "formed" | "dissolved";

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export default function Scene1Hero() {
  const [phase, setPhase] = useState<Phase>("dark");

  const particles = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        startX: (seededRandom(i * 2 + 1) - 0.5) * 1200,
        startY: (seededRandom(i * 2 + 2) - 0.5) * 1200,
        endX: (seededRandom(i * 3 + 1) - 0.5) * 80,
        endY: (seededRandom(i * 3 + 2) - 0.5) * 40,
        dur: 2.5 + seededRandom(i * 4) * 2,
        del: seededRandom(i * 5) * 0.6,
        size: 1 + seededRandom(i * 6) * 2,
      })),
    []
  );

  const explosion = useMemo(
    () =>
      Array.from({ length: 100 }, (_, i) => ({
        angle: (i / 100) * Math.PI * 2,
        radius: 150 + seededRandom(i + 100) * 300,
        dur: 1.5 + seededRandom(i + 200) * 1.5,
        del: seededRandom(i + 300) * 0.4,
      })),
    []
  );

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("dot"), 400),
      setTimeout(() => setPhase("gathering"), 1200),
      setTimeout(() => setPhase("formed"), 3500),
      setTimeout(() => setPhase("dissolved"), 6000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="scene-section" style={{ height: "100vh" }}>
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          {phase === "dark" && (
            <motion.div key="dark" className="absolute inset-0 bg-[#06070A]" exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
          )}

          {phase === "dot" && (
            <motion.div key="dot" className="absolute inset-0 flex items-center justify-center bg-[#06070A]">
              <motion.div
                className="w-2 h-2 rounded-full bg-[#4F7DFF]"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0.8] }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ boxShadow: "0 0 20px rgba(79, 125, 255, 0.8), 0 0 60px rgba(79, 125, 255, 0.4)" }}
              />
            </motion.div>
          )}

          {phase === "gathering" && (
            <motion.div key="gathering" className="absolute inset-0 flex items-center justify-center bg-[#06070A]">
              {particles.map((p, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-[#4F7DFF]"
                  style={{ width: p.size, height: p.size }}
                  initial={{ x: p.startX, y: p.startY, opacity: 0 }}
                  animate={{ x: p.endX, y: p.endY, opacity: [0, 1, 1, 0.9] }}
                  transition={{ duration: p.dur, delay: p.del, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
              ))}
            </motion.div>
          )}

          {phase === "formed" && (
            <motion.div key="formed" className="absolute inset-0 flex items-center justify-center bg-[#06070A]">
              <div className="relative">
                <motion.h1
                  className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-[0.15em] text-white text-center leading-none"
                  initial={{ opacity: 0, scale: 0.5, filter: "blur(30px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{
                    textShadow: "0 0 40px rgba(79, 125, 255, 0.4), 0 0 80px rgba(79, 125, 255, 0.2), 0 0 120px rgba(79, 125, 255, 0.1)",
                  }}
                >
                  THE
                  <br />
                  HELPEX
                </motion.h1>
                <motion.div
                  className="absolute -inset-20 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 2, delay: 0.5 }}
                  style={{ background: "radial-gradient(circle at center, rgba(79, 125, 255, 0.1) 0%, transparent 60%)" }}
                />
              </div>
            </motion.div>
          )}

          {phase === "dissolved" && (
            <motion.div key="dissolved" className="absolute inset-0 flex items-center justify-center bg-[#06070A]">
              <motion.h1
                className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-[0.15em] text-white text-center leading-none"
                initial={{ opacity: 1, scale: 1 }}
                animate={{ opacity: 0, scale: 1.2, filter: "blur(20px)" }}
                transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  textShadow: "0 0 40px rgba(79, 125, 255, 0.4), 0 0 80px rgba(79, 125, 255, 0.2)",
                }}
              >
                THE
                <br />
                HELPEX
              </motion.h1>
              {explosion.map((p, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 rounded-full bg-[#4F7DFF]"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{
                    x: Math.cos(p.angle) * p.radius,
                    y: Math.sin(p.angle) * p.radius,
                    opacity: 0,
                    scale: 0,
                  }}
                  transition={{ duration: p.dur, delay: p.del, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {phase === "dissolved" && (
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#BFC8D8]">Scroll</span>
          <motion.div
            className="w-[1px] h-8 bg-gradient-to-b from-[#4F7DFF] to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </section>
  );
}
