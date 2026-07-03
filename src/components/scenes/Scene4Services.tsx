"use client";

import { motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useRef, useState, useCallback, MouseEvent } from "react";

const SERVICES = [
  {
    title: "Enterprise Software",
    description: "Scalable systems built for mission-critical operations.",
    icon: "⬡",
    code: `const api = new EnterpriseAPI();\nawait api.deploy({ scale: "global" });`,
    stat: "99.99%",
    statLabel: "Uptime",
  },
  {
    title: "Mobile Applications",
    description: "Native and cross-platform mobile experiences.",
    icon: "◈",
    code: `const app = new CrossPlatform();\napp.render(<NativeUI />);`,
    stat: "4.9★",
    statLabel: "Avg Rating",
  },
  {
    title: "Cloud Infrastructure",
    description: "Cloud-native architecture and deployment pipelines.",
    icon: "☁",
    code: `const cluster = kube.scale(100);\ncluster.deploy(region: "us-east");`,
    stat: "10M+",
    statLabel: "Requests/Day",
  },
  {
    title: "AI & Automation",
    description: "Intelligent automation and machine learning solutions.",
    icon: "◉",
    code: `const model = ai.train(data);\nmodel.predict(future);`,
    stat: "100×",
    statLabel: "Faster",
  },
  {
    title: "E-Commerce",
    description: "End-to-end digital commerce platforms.",
    icon: "◇",
    code: `const store = new Commerce();\nstore.launch({ products: 10000 });`,
    stat: "$2B+",
    statLabel: "GMV Processed",
  },
  {
    title: "Custom ERP",
    description: "Tailored enterprise resource planning systems.",
    icon: "▣",
    code: `const erp = new ResourcePlanner();\nerp.optimize(workflow);`,
    stat: "60%",
    statLabel: "Cost Reduction",
  },
  {
    title: "CRM Systems",
    description: "Customer relationship management at scale.",
    icon: "△",
    code: `const crm = new CRM();\ncrm.nurture(leads, { ai: true });`,
    stat: "3×",
    statLabel: "Lead Conversion",
  },
  {
    title: "SaaS Products",
    description: "Full-stack SaaS product development.",
    icon: "⬢",
    code: `const saas = new Platform();\nsaas.deploy({ multiTenant: true });`,
    stat: "500K+",
    statLabel: "Active Users",
  },
  {
    title: "Process Automation",
    description: "Workflow optimization and intelligent automation.",
    icon: "⊕",
    code: `const flow = new Automation();\nflow.execute(pipeline);`,
    stat: "85%",
    statLabel: "Time Saved",
  },
];

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="font-mono text-[10px] md:text-xs leading-relaxed text-[#4F7DFF]/70 bg-[#4F7DFF]/5 rounded px-3 py-2 border border-[#4F7DFF]/10 mt-3 overflow-hidden">
      {code.split("\n").map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * i, duration: 0.4 }}
        >
          <span className="text-[#BFC8D8]/40 mr-2">{">"}</span>
          {line}
        </motion.div>
      ))}
    </div>
  );
}

function ServiceCard({ service, index }: { service: (typeof SERVICES)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      ref={ref}
      className="relative cursor-pointer"
      initial={{ opacity: 0, y: 60, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.8, delay: 0.06 * index, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ perspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="glass-panel p-6 md:p-8 relative overflow-hidden h-full"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{
          scale: isHovered ? 1.03 : 1,
          z: isHovered ? 30 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* Ambient glow on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          style={{
            background:
              "radial-gradient(circle at 30% 20%, rgba(79, 125, 255, 0.08) 0%, transparent 60%)",
          }}
        />

        {/* Top accent line */}
        <motion.div
          className="absolute top-0 left-0 h-[1px] bg-gradient-to-r from-[#4F7DFF]/60 to-transparent"
          animate={{ width: isHovered ? "100%" : "0%" }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        />

        <div className="relative z-10">
          {/* Icon + Title */}
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              className="w-10 h-10 rounded border border-[#4F7DFF]/20 flex items-center justify-center text-lg"
              animate={
                isHovered
                  ? {
                      borderColor: "rgba(79, 125, 255, 0.5)",
                      boxShadow: "0 0 15px rgba(79, 125, 255, 0.2)",
                    }
                  : {
                      borderColor: "rgba(79, 125, 255, 0.2)",
                      boxShadow: "0 0 0px rgba(79, 125, 255, 0)",
                    }
              }
              transition={{ duration: 0.5 }}
            >
              <span className="text-[#4F7DFF]">{service.icon}</span>
            </motion.div>
            <div>
              <h3 className="text-sm md:text-base font-medium text-white tracking-wide">
                {service.title}
              </h3>
            </div>
          </div>

          <p className="text-xs md:text-sm text-[#BFC8D8]/60 leading-relaxed mb-4">
            {service.description}
          </p>

          {/* Code snippet on hover */}
          <motion.div
            initial={false}
            animate={{ height: isHovered ? "auto" : 0, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <CodeBlock code={service.code} />
          </motion.div>

          {/* Stat counter */}
          <motion.div
            className="flex items-baseline gap-2 mt-4 pt-3 border-t border-white/5"
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0.4, y: isHovered ? 0 : 5 }}
            transition={{ duration: 0.4, delay: isHovered ? 0.1 : 0 }}
          >
            <span className="text-lg md:text-xl font-light text-[#4F7DFF]">
              {service.stat}
            </span>
            <span className="text-[10px] text-[#BFC8D8]/40 tracking-wider uppercase">
              {service.statLabel}
            </span>
          </motion.div>
        </div>

        {/* Floating particles on hover */}
        {isHovered &&
          Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] h-[2px] rounded-full bg-[#4F7DFF]"
              initial={{ opacity: 0, x: "50%", y: "50%" }}
              animate={{
                opacity: [0, 0.6, 0],
                x: `${20 + Math.sin(i * 0.8) * 60}%`,
                y: `${20 + Math.cos(i * 0.8) * 60}%`,
              }}
              transition={{
                duration: 2 + i * 0.3,
                delay: i * 0.15,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}

        {/* Bottom line */}
        <motion.div
          className="absolute bottom-0 left-0 h-[1px] bg-[#4F7DFF]"
          animate={{ width: isHovered ? "100%" : "0%" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function Scene4Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section className="relative w-full min-h-screen py-24 md:py-32" ref={ref} id="services">
      <div className="absolute inset-0 flex flex-col items-center px-4 md:px-8 z-10">
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] tracking-[0.6em] uppercase text-[#BFC8D8]/50 block mb-5">
            What We Build
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wider text-white">
            Services
          </h2>
          <div className="w-12 h-[1px] bg-[#4F7DFF]/40 mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-6xl w-full">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
