"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowingButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}

export default function GlowingButton({ children, className = "", onClick, href }: GlowingButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          onClick={onClick}
          className={`
            relative group cursor-pointer
            inline-flex items-center justify-center
            px-8 py-4
            bg-transparent
            border border-[#4F7DFF]/40
            text-white font-medium text-sm tracking-widest uppercase
            transition-all duration-500
            hover:border-[#4F7DFF] hover:bg-[#4F7DFF]/10
            ${className}
          `}
        >
          <span className="relative z-10">{children}</span>
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ boxShadow: "0 0 30px rgba(79, 125, 255, 0.3), 0 0 60px rgba(79, 125, 255, 0.1)" }}
          />
          <div className="absolute -inset-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[#4F7DFF]/20 via-[#7DA7FF]/10 to-[#4F7DFF]/20 blur-sm -z-10 pointer-events-none" />
        </a>
      ) : (
        <button
          onClick={onClick}
          className={`
            relative group cursor-pointer
            inline-flex items-center justify-center
            px-8 py-4
            bg-transparent
            border border-[#4F7DFF]/40
            text-white font-medium text-sm tracking-widest uppercase
            transition-all duration-500
            hover:border-[#4F7DFF] hover:bg-[#4F7DFF]/10
            ${className}
          `}
        >
          <span className="relative z-10">{children}</span>
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ boxShadow: "0 0 30px rgba(79, 125, 255, 0.3), 0 0 60px rgba(79, 125, 255, 0.1)" }}
          />
          <div className="absolute -inset-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[#4F7DFF]/20 via-[#7DA7FF]/10 to-[#4F7DFF]/20 blur-sm -z-10 pointer-events-none" />
        </button>
      )}
    </motion.div>
  );
}
