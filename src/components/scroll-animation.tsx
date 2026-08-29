"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

// Props untuk scroll animation wrapper
interface ScrollAnimationProps {
   children: ReactNode;
   className?: string;
   delay?: number;
   direction?: "up" | "down" | "left" | "right";
}

export default function ScrollAnimation({
   children,
   className = "",
   delay = 0,
   direction = "up",
}: ScrollAnimationProps) {
   // Tentukan initial position berdasarkan direction
   const getInitialPosition = () => {
      switch (direction) {
         case "up":
            return { y: 50 };
         case "down":
            return { y: -50 };
         case "left":
            return { x: 50 };
         case "right":
            return { x: -50 };
         default:
            return { y: 50 };
      }
   };

   return (
      <motion.div 
         initial={{ opacity: 0, ...getInitialPosition() }}
         whileInView={{ opacity: 1, x: 0, y: 0 }}
         viewport={{ once: true, margin: "-100px" }}
         transition={{ duration: 0.6, delay, ease: "easeOut" }}
         className={className}
      >
         {children}
      </motion.div>
   );
}