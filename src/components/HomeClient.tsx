"use client";

import { useState, useEffect, Suspense, useCallback, useRef, Component, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

import SmoothScroll from "@/components/ui/SmoothScroll";
import Scene1Hero from "@/components/scenes/Scene1Hero";
import Scene2DigitalCore from "@/components/scenes/Scene2DigitalCore";
import Scene3InfiniteGrid from "@/components/scenes/Scene3InfiniteGrid";
import Scene4Services from "@/components/scenes/Scene4Services";
import Scene5Architecture from "@/components/scenes/Scene5Architecture";
import Scene6Products from "@/components/scenes/Scene6Products";
import Scene7Process from "@/components/scenes/Scene7Process";
import Scene8Stats from "@/components/scenes/Scene8Stats";
import Scene9Testimonials from "@/components/scenes/Scene9Testimonials";
import Scene10Footer from "@/components/scenes/Scene10Footer";

const SceneCanvas = dynamic(() => import("@/components/SceneCanvas"), { ssr: false });

class CanvasErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    let mounted = true;
    const interval = setInterval(() => {
      if (!mounted) return;
      setProgress((prev) => {
        const next = prev + Math.random() * 12 + 4;
        if (next >= 100) {
          clearInterval(interval);
          if (!doneRef.current) {
            doneRef.current = true;
            setTimeout(() => {
              if (mounted) onComplete();
            }, 500);
          }
          return 100;
        }
        return next;
      });
    }, 80);

    const safetyTimer = setTimeout(() => {
      if (mounted && !doneRef.current) {
        doneRef.current = true;
        onComplete();
      }
    }, 5000);

    return () => {
      mounted = false;
      clearInterval(interval);
      clearTimeout(safetyTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: "#06070A" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-8"
      >
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-[#4F7DFF] animate-pulse" />
          <span className="text-xs tracking-[0.5em] uppercase text-[#BFC8D8] font-light">
            THE HELPEX
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-[#4F7DFF] animate-pulse" />
        </div>

        <div className="w-40 h-[1px] bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-[#4F7DFF]"
            animate={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return <div ref={glowRef} className="cursor-glow" />;
}

function ScrollTracker({ onScroll }: { onScroll: (v: number) => void }) {
  useEffect(() => {
    const handler = () => {
      const top = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      onScroll(h > 0 ? top / h : 0);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [onScroll]);
  return null;
}

function MouseTracker({ onMouse }: { onMouse: (v: { x: number; y: number }) => void }) {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      onMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, [onMouse]);
  return null;
}

export default function HomeClient() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleLoadComplete = useCallback(() => setIsLoading(false), []);
  const handleScroll = useCallback((v: number) => setScrollProgress(v), []);
  const handleMouse = useCallback((v: { x: number; y: number }) => setMousePosition(v), []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      <SmoothScroll>
        <CursorGlow />
        <ScrollTracker onScroll={handleScroll} />
        <MouseTracker onMouse={handleMouse} />

        <CanvasErrorBoundary>
          <Suspense fallback={null}>
            <SceneCanvas scrollProgress={scrollProgress} mousePosition={mousePosition} />
          </Suspense>
        </CanvasErrorBoundary>

        <main className="relative z-10">
          <Scene1Hero />
          <Scene2DigitalCore />
          <Scene3InfiniteGrid />
          <Scene4Services />
          <Scene5Architecture />
          <Scene6Products />
          <Scene7Process />
          <Scene8Stats />
          <Scene9Testimonials />
          <Scene10Footer />
        </main>
      </SmoothScroll>
    </>
  );
}
