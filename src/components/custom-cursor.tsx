"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorXSpring = useSpring(cursorX, { stiffness: 500, damping: 50 });
  const cursorYSpring = useSpring(cursorY, { stiffness: 500, damping: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMapHovering, setIsMapHovering] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerType = () => setIsDesktopPointer(mediaQuery.matches);
    updatePointerType();
    mediaQuery.addEventListener("change", updatePointerType);

    return () => mediaQuery.removeEventListener("change", updatePointerType);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer) return;

    const moveCursor = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    const handlePointerState = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const insideMap = !!target && (
        !!target.closest("iframe") ||
        !!target.closest(".map-shell") ||
        !!target.closest("[data-map-area]")
      );

      const insideInteractive = !!target && (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        !!target.closest("a") ||
        !!target.closest("button") ||
        !!target.closest("[data-hoverable]") ||
        !!target.closest("[data-cursor-hover]")
      );

      setIsHovering(insideInteractive && !insideMap);
      setIsMapHovering(insideMap);
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setIsMapHovering(false);
    };

    const updateMapCursor = () => {
      document.body.classList.toggle("cursor-map-hover", isMapHovering);
    };

    updateMapCursor();

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handlePointerState);
    window.addEventListener("mouseout", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handlePointerState);
      window.removeEventListener("mouseout", handleMouseLeave);
      document.body.classList.remove("cursor-map-hover");
    };
  }, [cursorX, cursorY, isDesktopPointer, isMapHovering]);

  if (!isDesktopPointer) return null;

  return (
    <>
      <motion.div
        className="custom-cursor text-white"
        style={{ left: cursorXSpring, top: cursorYSpring }}
        animate={{
          width: isHovering ? 40 : 20,
          height: isHovering ? 40 : 20,
          backgroundColor: isHovering
            ? "rgba(255, 255, 255, 0.3)"
            : "rgba(0, 0, 0, 0)",
          opacity: isMapHovering ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 50 }}
      />
      <motion.div
        className="custom-cursor-dot text-white"
        style={{ left: cursorX, top: cursorY }}
        animate={{ opacity: isMapHovering ? 0 : 1 }}
      />
    </>
  );
}
