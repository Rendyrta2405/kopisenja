"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// Data stats untuk counter animation
const stats = [
  { number: 5, suffix: "+", label: "Tahun Pengalaman" },
  { number: 10000, suffix: "+", label: "Pelanggan Bahagia" },
  { number: 50, suffix: "+", label: "Menu Signature" },
  { number: 12, suffix: "", label: "Partner Petani Lokal" },
];

// Counter component dengan animation
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
          
          // Animation duration dan frame calculation
          const duration = 2000; // 2 detik
          const frames = 60; // 60fps
          const increment = target / frames;
          let current = 0;
          
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / frames);
        }
      },
      { threshold: 0.5 } // Trigger saat 50% element visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target, hasStarted]);

  // Format angka: 10000 → 10K, 1000 → 1K
  const formatNumber = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + "K";
    }
    return num.toString();
  };

  return (
    <div ref={ref} className="inline-block">
      <span
        className="text-6xl md:text-7xl font-bold text-senja-brown dark:text-senja-cream"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        {formatNumber(count)}{suffix}
      </span>
    </div>
  );
}

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax scroll untuk image
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const smoothImageY = useSpring(imageY, { stiffness: 100, damping: 30 });

  return (
    <section
      ref={containerRef}
      id="about"
      className="py-32 px-6 md:px-12 lg:px-20 bg-white dark:bg-senja-brown/30 relative overflow-hidden"
    >
      {/* Background number */}
      <div
        className="absolute top-20 left-0 text-[20rem] md:text-[30rem] font-bold text-senja-brown/5 dark:text-senja-cream/5 leading-none pointer-events-none select-none"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        03
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* EDITORIAL HEADER */}
        <div className="mb-20 md:mb-28">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-senja-brown dark:bg-senja-cream" />
            <span className="text-senja-brown/80 dark:text-senja-cream/80 text-sm tracking-[0.3em] uppercase">
              Our Story
            </span>
          </div>

          <div className="overflow-hidden">
            <h2
              className="text-senja-brown dark:text-senja-cream leading-[0.9]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(3rem, 8vw, 7rem)",
              }}
            >
              <span className="block font-light italic">Lebih dari</span>
              <span className="block font-bold">
                Sekadar <span className="text-senja-gold">Kopi</span>
              </span>
            </h2>
          </div>
        </div>

        {/* SPLIT SCREEN CONTENT */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT: IMAGE DENGAN PARALLAX */}
          <motion.div
            style={{ y: smoothImageY }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <motion.div
              initial={{ scale: 1.2 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-full h-full"
            >
              <Image
                src="/kopi-senja-about.webp"
                alt="Kopi Senja interior"
                width={1200}
                height={1500}
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                priority={false}
                placeholder="blur"
                blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiM0QTNCMzIiLz48L3N2Zz4="
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            
            {/* Caption di dalam image */}
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs tracking-widest uppercase opacity-80">Est. 2019</span>
              <p className="text-lg mt-2" style={{ fontFamily: "var(--font-cormorant)" }}>
                "Setiap cangkir adalah cerita"
              </p>
            </div>

            {/* Corner decorations */}
            <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-senja-gold" />
            <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-senja-gold" />
          </motion.div>

          {/* RIGHT: TEXT CONTENT */}
          <div className="space-y-8">
            {/* Quote besar */}
            <motion.blockquote
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative pl-8 border-l-2 border-senja-gold"
            >
              <p
                className="text-2xl md:text-3xl text-senja-brown dark:text-senja-cream font-light italic leading-relaxed"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Kami percaya bahwa secangkir kopi yang baik bisa mengubah hari Anda
                menjadi lebih baik. Itulah mengapa kami memilih setiap biji dengan
                hati-hati.
              </p>
              <footer className="mt-4 text-sm text-senja-brown/80 dark:text-senja-cream/80">
                — Founder, Kopi Senja
              </footer>
            </motion.blockquote>

            {/* Paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <p className="text-senja-brown/80 dark:text-senja-cream/80 leading-relaxed">
                Kopi Senja lahir dari kecintaan kami terhadap kopi berkualitas dan
                momen-momen tenang di akhir hari. Sejak 2019, kami telah melayani
                ribuan pelanggan dengan biji kopi pilihan dari petani lokal Indonesia.
              </p>
              <p className="text-senja-brown/80 dark:text-senja-cream/80 leading-relaxed">
                Setiap biji kopi kami roast dengan presisi, diseduh oleh barista
                berpengalaman, dan disajikan dengan cinta. Kami tidak hanya menjual
                kopi — kami menjual pengalaman.
              </p>
            </motion.div>

            {/* STATS GRID */}
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-senja-brown/20 dark:border-senja-cream/20">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                  <p className="text-sm text-senja-brown/80 dark:text-senja-cream/80 mt-2 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}