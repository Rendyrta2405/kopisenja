"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MenuItem, formatPrice } from "@/data/menu-data";
import { useRef } from "react";

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export default function MenuCard({ item, index }: MenuCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse position untuk 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring untuk smooth movement
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 100,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 100,
    damping: 30,
  });

  // Handle mouse move untuk tilt effect
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Normalisasi posisi mouse (-0.5 sampai 0.5)
    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      // Entrance animation
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      // 3D tilt style
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className="group group-menu relative aspect-[3/4] overflow-hidden bg-senja-brown/5 dark:bg-senja-cream/5"
      data-hoverable
    >
      {/* IMAGE */}
      <motion.div
        className="absolute inset-0"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Image
          src={item.image}
          alt={item.name}
          width={800}
          height={1067}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 25vw"
          loading="lazy"
          priority={false}
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiM0QTNCMzIiLz48L3N2Zz4="
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* GRADIENT OVERLAY - muncul saat hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 menu-overlay transition-opacity duration-500" />

      {/* TOP: Nomor editorial + Tags */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10">
        {/* Nomor besar editorial */}
        <span
          className="text-white/40 text-6xl font-bold leading-none"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {item.number}
        </span>

        {/* Tags */}
        <div className="flex flex-col gap-1 items-end">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-senja-gold/90 text-senja-brown text-[10px] font-bold tracking-wider uppercase rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* BOTTOM: Info yang slide up saat hover */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
        {/* Info yang selalu visible */}
        <div className="transform transition-transform duration-500 menu-origin">
          {item.origin && (
            <span className="text-senja-gold text-xs tracking-widest uppercase mb-2 block">
              {item.origin}
            </span>
          )}
          <h3
            className="text-white text-3xl md:text-4xl font-bold mb-1 leading-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {item.name}
          </h3>
          <p className="text-white/70 text-sm italic">
            {item.description}
          </p>
        </div>

        {/* Info yang muncul saat hover (slide up) */}
        <div className="overflow-hidden h-0 menu-info transition-all duration-500">
          <div className="pt-4 mt-4 border-t border-white/20 transform translate-y-4 menu-description transition-transform duration-500">
            <p className="text-white/80 text-sm mb-4 line-clamp-2">
              {item.longDescription}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-senja-gold text-2xl font-bold" style={{ fontFamily: "var(--font-cormorant)" }}>
                {formatPrice(item.price)}
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full bg-senja-gold text-senja-brown flex items-center justify-center text-xl"
              >
                +
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Corner decoration */}
      <div className="absolute top-6 right-6 w-12 h-12 border-t border-r border-white/20 opacity-0 menu-decoration transition-opacity duration-500" />
      <div className="absolute bottom-6 left-6 w-12 h-12 border-b border-l border-white/20 opacity-0 menu-decoration transition-opacity duration-500" />
    </motion.div>
  );
}