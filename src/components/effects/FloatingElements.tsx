"use client";

import { motion } from "framer-motion";

export function FloatingElements() {
  const elements = [
    { size: 8, x: "15%", y: "20%", delay: 0 },
    { size: 6, x: "80%", y: "30%", delay: 0.5 },
    { size: 10, x: "70%", y: "70%", delay: 1 },
    { size: 5, x: "25%", y: "75%", delay: 1.5 },
    { size: 7, x: "90%", y: "55%", delay: 0.8 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-primary/20 backdrop-blur-sm"
          style={{
            width: el.size,
            height: el.size,
            left: el.x,
            top: el.y,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: el.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
