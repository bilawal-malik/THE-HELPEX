"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";

const TESTIMONIALS = [
  {
    quote: "THE HELPEX transformed our legacy systems into a modern, scalable platform. The craftsmanship is unmatched.",
    author: "Sarah Chen",
    role: "CTO, Vertex Industries",
    metric: "3× faster",
    metricLabel: "deployment speed",
  },
  {
    quote: "Their attention to engineering detail is extraordinary. Every system they build feels like it was designed to last decades.",
    author: "Marcus Webb",
    role: "VP Engineering, NovaTech",
    metric: "99.99%",
    metricLabel: "system uptime",
  },
  {
    quote: "Working with THE HELPEX felt like having an elite engineering team embedded in our organization.",
    author: "Aisha Patel",
    role: "CEO, Stratos Cloud",
    metric: "40%",
    metricLabel: "cost reduction",
  },
  {
    quote: "They don't just write code — they architect solutions. Our platform handles 10x the load since their overhaul.",
    author: "James Ortega",
    role: "Director of Technology, Pulse Digital",
    metric: "10×",
    metricLabel: "traffic capacity",
  },
];

export default function Scene9Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-12%" });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [isInView, nextTestimonial]);

  return (
    <section className="relative w-full min-h-screen py-24 md:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-8 z-10">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] tracking-[0.6em] uppercase text-[#BFC8D8]/50 block mb-5">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-white">
            Client Voices
          </h2>
          <div className="w-12 h-[1px] bg-[#4F7DFF]/40 mx-auto mt-6" />
        </motion.div>

        {/* Orbiting cards layout */}
        <div className="relative w-full max-w-5xl min-h-[400px] md:min-h-[350px] flex items-center justify-center">
          {/* Orbit ring */}
          <motion.div
            className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-[#4F7DFF]/8 pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1.5, delay: 0.3 }}
          />
          <motion.div
            className="absolute w-[200px] h-[200px] md:w-[350px] md:h-[350px] rounded-full border border-[#4F7DFF]/5 pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />

          {/* Orbiting thumbnail cards */}
          {TESTIMONIALS.map((t, i) => {
            const angle = (i / TESTIMONIALS.length) * Math.PI * 2 - Math.PI / 2;
            const isActive = activeIndex === i;
            const radius = isActive ? 0 : 160;

            return (
              <motion.div
                key={i}
                className="absolute cursor-pointer"
                animate={{
                  x: isActive ? 0 : Math.cos(angle) * radius,
                  y: isActive ? 0 : Math.sin(angle) * radius,
                  scale: isActive ? 1 : 0.65,
                  opacity: isActive ? 1 : 0.3,
                  filter: isActive ? "blur(0px)" : "blur(3px)",
                  zIndex: isActive ? 20 : 5,
                }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                onClick={() => setActiveIndex(i)}
              >
                <div
                  className={`glass-panel p-6 md:p-8 transition-colors duration-500 ${
                    isActive
                      ? "border-[#4F7DFF]/20 w-[340px] md:w-[600px]"
                      : "w-[160px] md:w-[200px] pointer-events-none"
                  }`}
                >
                  {isActive ? (
                    /* Active card - full content */
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="w-8 h-[1px] bg-[#4F7DFF]/50 mb-5" />

                        <p className="text-sm md:text-base font-light text-white/85 leading-relaxed mb-6">
                          &ldquo;{t.quote}&rdquo;
                        </p>

                        <div className="flex items-end justify-between">
                          <div>
                            <p className="text-sm font-medium text-white tracking-wider">
                              {t.author}
                            </p>
                            <p className="text-[10px] text-[#BFC8D8]/40 tracking-wider mt-1">
                              {t.role}
                            </p>
                          </div>

                          <div className="text-right">
                            <div className="text-lg font-light text-[#4F7DFF]">
                              {t.metric}
                            </div>
                            <div className="text-[9px] text-[#BFC8D8]/30 tracking-wider">
                              {t.metricLabel}
                            </div>
                          </div>
                        </div>

                        {/* Holographic shimmer */}
                        <motion.div
                          className="absolute inset-0 pointer-events-none rounded-[inherit]"
                          animate={{
                            background: [
                              "linear-gradient(135deg, rgba(79,125,255,0.03) 0%, transparent 40%, rgba(125,167,255,0.02) 100%)",
                              "linear-gradient(135deg, rgba(125,167,255,0.02) 0%, transparent 40%, rgba(79,125,255,0.03) 100%)",
                              "linear-gradient(135deg, rgba(79,125,255,0.03) 0%, transparent 40%, rgba(125,167,255,0.02) 100%)",
                            ],
                          }}
                          transition={{ duration: 4, repeat: Infinity }}
                        />
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    /* Inactive card - minimal */
                    <div className="text-center py-2">
                      <div className="text-[10px] text-[#BFC8D8]/30 tracking-wider mb-1">
                        {t.author.split(" ")[0]}
                      </div>
                      <div className="w-4 h-[1px] bg-[#4F7DFF]/20 mx-auto" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation dots */}
        <motion.div
          className="flex gap-3 mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-[2px] transition-all duration-500 cursor-pointer ${
                activeIndex === i
                  ? "bg-[#4F7DFF] w-10"
                  : "bg-[#BFC8D8]/15 w-6 hover:bg-[#BFC8D8]/30"
              }`}
            />
          ))}
        </motion.div>

        {/* Auto-advance indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.3 } : { opacity: 0 }}
        >
          <div className="w-16 h-[1px] bg-[#BFC8D8]/20 relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-[#4F7DFF]/60"
              key={activeIndex}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 6, ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
