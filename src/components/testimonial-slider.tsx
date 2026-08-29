"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/testimonial-data";

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 = left, 1 = right
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play setiap 6 detik
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const goToTestimonial = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const nextTestimonial = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Variants untuk animasi slide
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 bg-senja-cream dark:bg-senja-brown relative overflow-hidden">
      {/* Background number */}
      <div
        className="absolute top-20 right-0 text-[20rem] md:text-[30rem] font-bold text-senja-brown/5 dark:text-senja-cream/5 leading-none pointer-events-none select-none"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        04
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* EDITORIAL HEADER */}
        <div className="mb-20 md:mb-28">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-senja-brown dark:bg-senja-cream" />
            <span className="text-senja-brown/80 dark:text-senja-cream/80 text-sm tracking-[0.3em] uppercase">
              Testimonials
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
              <span className="block font-light italic">Kata</span>
              <span className="block font-bold">
                Mereka <span className="text-senja-gold">Tentang Kami</span>
              </span>
            </h2>
          </div>
        </div>

        {/* TESTIMONIAL SHOWCASE */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Large quote mark decoration */}
          <div
            className="absolute -top-10 left-0 text-[15rem] text-senja-gold/20 leading-none pointer-events-none select-none"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            "
          </div>

          {/* Main content area */}
          <div className="relative min-h-[400px] md:min-h-[500px] flex items-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.4 },
                }}
                className="w-full"
              >
                <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-center">
                  {/* LEFT: Avatar & Info */}
                  <div className="flex flex-col items-center md:items-start">
                    {/* Avatar dengan frame editorial */}
                    <div className="relative mb-6">
                      <div className="absolute inset-0 border-2 border-senja-gold translate-x-3 translate-y-3" />
                      <Image
                        src={current.avatar}
                        alt={current.name}
                        width={160}
                        height={160}
                        sizes="(max-width: 768px) 128px, 160px"
                        loading="lazy"
                        priority={false}
                        placeholder="blur"
                        blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiM0QTNCMzIiLz48L3N2Zz4="
                        className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover"
                      />
                    </div>

                    {/* Name & Role */}
                    <h4
                      className="text-2xl md:text-3xl font-bold text-senja-brown dark:text-senja-cream mb-2"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {current.name}
                    </h4>
                    <p className="text-senja-brown/80 dark:text-senja-cream/80 text-sm uppercase tracking-wider">
                      {current.role}
                    </p>

                    {/* Rating stars */}
                    <div className="flex gap-1 mt-4">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-2xl ${
                            i < current.rating ? "text-senja-gold" : "text-senja-brown/20 dark:text-senja-cream/20"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT: Quote Text */}
                  <div>
                    <p
                      className="text-2xl md:text-3xl lg:text-4xl text-senja-brown dark:text-senja-cream font-light italic leading-relaxed"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      "{current.text}"
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* NAVIGATION */}
          <div className="flex items-center justify-between mt-16 pt-8 border-t border-senja-brown/20 dark:border-senja-cream/20">
            {/* Counter */}
            <div className="flex items-baseline gap-2">
              <span
                className="text-4xl font-bold text-senja-brown dark:text-senja-cream"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {String(currentIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-senja-brown/70 dark:text-senja-cream/70 text-lg">
                / {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>

            {/* Arrow buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                aria-label="Lihat testimonial sebelumnya"
                onClick={prevTestimonial}
                className="group w-14 h-14 rounded-full border-2 border-senja-brown/30 dark:border-senja-cream/30 flex items-center justify-center hover:border-senja-gold hover:bg-senja-gold transition-all duration-300"
                data-hoverable
              >
                <span className="text-senja-brown dark:text-senja-cream group-hover:text-senja-brown text-2xl transition-colors">
                  ←
                </span>
              </button>
              <button
                type="button"
                aria-label="Lihat testimonial berikutnya"
                onClick={nextTestimonial}
                className="group w-14 h-14 rounded-full border-2 border-senja-brown/30 dark:border-senja-cream/30 flex items-center justify-center hover:border-senja-gold hover:bg-senja-gold transition-all duration-300"
                data-hoverable
              >
                <span className="text-senja-brown dark:text-senja-cream group-hover:text-senja-brown text-2xl transition-colors">
                  →
                </span>
              </button>
            </div>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Lihat testimonial ${index + 1}`}
                onClick={() => goToTestimonial(index)}
                className="transition-all duration-300"
                data-hoverable
              >
                <div
                  className={`h-[2px] transition-all duration-500 ${
                    index === currentIndex
                      ? "w-12 bg-senja-gold"
                      : "w-6 bg-senja-brown/30 dark:bg-senja-cream/30 hover:bg-senja-brown/60 dark:hover:bg-senja-cream/60"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}