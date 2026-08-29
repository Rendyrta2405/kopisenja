"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const HERO_VIDEO = "/kopi-senja-video.webm";
const HERO_VIDEO_MP4 = "/kopi-senja-video.mp4";
const HERO_IMAGE = "/kopi-senja-hero.webp";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDOMLoaded, setIsDOMLoaded] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    setIsDOMLoaded(false);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 300]), {
    stiffness: 100,
    damping: 30,
  });
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 150]), {
    stiffness: 100,
    damping: 30,
  });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const itemVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] as const },
    },
  };
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.5 } },
  };

  useEffect(() => {
    // 1. Saat komponen dimuat dan status masih LOADING: kunci scroll
    if (isDOMLoaded) {
      document.body.style.overflow = "hidden";
    } else {
      // 2. Saat LOADING SELESAI: kembalikan scroll seperti semula
      document.body.style.overflow = "unset";
    }

    // Fungsi pembersihan (cleanup function) jika komponen di-unmount tiba-tiba
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isDOMLoaded]);

  return (
    <section ref={containerRef} id="home" className="relative h-screen overflow-hidden bg-black">
      {isDOMLoaded && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black">
          <Image src={HERO_IMAGE} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
          <div className="relative z-10 text-center text-white">
            <div className="mb-6 text-7xl">☕</div>
            <p className="text-senja-gold text-5xl font-bold" style={{ fontFamily: "var(--font-cormorant)" }}>
              Kopi Senja
            </p>
            <p className="mt-4 text-white/70 uppercase tracking-wider">Loading...</p>
          </div>
        </div>
      )}

       {!isDOMLoaded && (
          <>
            <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
              {isMobile ? (
                <Image
                  src={HERO_IMAGE}
                  alt="Interior Kopi Senja"
                  fill
                  priority
                  sizes="100vw"
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiM0QTNCMzIiLz48L3N2Zz4="
                  className="h-full w-full scale-110 object-cover"
                />
              ) : (
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster={HERO_IMAGE}
                  className="h-full w-full scale-110 object-cover"
                >
                  <source src={HERO_VIDEO} type="video/webm" />
                  <source src={HERO_VIDEO_MP4} type="video/mp4" />
                </video>
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
            </motion.div>
      
            <motion.div style={{ y: textY, opacity }} className="relative z-10 flex h-full flex-col justify-center px-6 md:px-12 lg:px-20">
              <div className="mx-auto w-full max-w-7xl">
                <motion.div variants={itemVariants} initial="hidden" animate="visible" className="mb-8">
                  <div className="inline-flex items-center gap-3 rounded-full border border-white/30 px-5 py-2 backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-senja-gold animate-pulse" />
                    <span className="text-sm font-medium uppercase tracking-wider text-white/90">Est. 2019 — Jakarta</span>
                  </div>
                </motion.div>
      
                <motion.h1 variants={containerVariants} initial="hidden" animate="visible" className="mb-8">
                  <motion.span variants={itemVariants} className="block overflow-hidden">
                    <span className="block text-white font-light italic leading-[0.9]" style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(3rem, 10vw, 9rem)" }}>
                      Nikmati Setiap
                    </span>
                  </motion.span>
                  <motion.span variants={itemVariants} className="block overflow-hidden">
                    <span className="mt-2 block font-bold leading-[0.9] text-senja-gold" style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(3rem, 10vw, 9rem)" }}>
                      Tetes Senja
                    </span>
                  </motion.span>
                </motion.h1>
      
                <motion.p variants={itemVariants} initial="hidden" animate="visible" className="mb-12 max-w-xl text-lg font-light leading-relaxed text-white/80 md:text-xl">
                  Biji kopi pilihan dari petani lokal, diseduh dengan presisi untuk menemani momen paling berharga Anda.
                </motion.p>
      
                <motion.div variants={itemVariants} initial="hidden" animate="visible" className="flex flex-col gap-4 sm:flex-row">
                  <MagneticButton href="#menu" primary>Jelajahi Menu</MagneticButton>
                  <MagneticButton href="#contact">Reservasi Meja</MagneticButton>
                </motion.div>
              </div>
            </motion.div>
      
            <div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-t border-white/10 bg-black/30 py-4 backdrop-blur-sm">
              <div className="flex animate-marquee whitespace-nowrap">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="mx-8 flex items-center gap-8">
                    {["Specialty Coffee", "Artisan Roasted", "Local Beans", "Since 2019", "Hand Brewed"].map((label) => (
                      <span key={label} className="flex items-center gap-8 text-sm uppercase tracking-widest text-white/60">
                        {label}<span className="text-senja-gold">✦</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
      
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-white/60">Scroll</span>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="h-12 w-px bg-gradient-to-b from-white/60 to-transparent" />
            </motion.div>
          </>
       )}
    </section>
  );
}

function MagneticButton({ children, href, primary = false }: { children: React.ReactNode; href: string; primary?: boolean }) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  return (
    <motion.a
      ref={buttonRef}
      href={href}
      onMouseMove={(event) => {
        if (!buttonRef.current) return;
        const rect = buttonRef.current.getBoundingClientRect();
        x.set((event.clientX - (rect.left + rect.width / 2)) / 4);
        y.set((event.clientY - (rect.top + rect.height / 2)) / 4);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-wider transition-all duration-300 ${primary ? "bg-senja-gold text-senja-brown hover:bg-white" : "border border-white/40 text-white hover:bg-white hover:text-senja-brown backdrop-blur-sm"}`}
      data-hoverable
    >
      <span>{children}</span><motion.span whileHover={{ x: 5 }}>→</motion.span>
    </motion.a>
  );
}
