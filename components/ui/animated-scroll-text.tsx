"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface AnimatedScrollTextProps {
  text: string;
  className?: string;
  offset?: ["start start" | "start center" | "start end" | "end start" | "end center" | "end end" | string, string];
  style?: React.CSSProperties;
}

export function AnimatedScrollText({ text, className = "", offset = ["start 0.8", "end 0.2"], style }: AnimatedScrollTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: offset as any,
  });

  const characters = text.split("");

  return (
    <p ref={containerRef} className={`flex flex-wrap ${className}`} style={style}>
      {characters.map((char, i) => {
        const start = i / characters.length;
        const end = start + 1 / characters.length;
        
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);

        return (
          <span key={i} className="relative">
            <span className="invisible">{char === " " ? "\u00A0" : char}</span>
            <motion.span
              style={{ opacity }}
              className="absolute top-0 left-0"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
}
