"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// Mock data dengan aspect ratio berbeda untuk masonry effect
const instagramPosts = [
  {
    id: 1,
    image: "/ig-feed/kopi-senja-ig-feed-1.webp",
    likes: 234,
    caption: "Morning brew ritual",
    aspect: "aspect-[3/4]", // Portrait
  },
  {
    id: 2,
    image: "/menus/aeropress.webp",
    likes: 189,
    caption: "Aeropress session",
    aspect: "aspect-square", // Square
  },
  {
    id: 3,
    image: "/ig-feed/kopi-senja-ig-feed-2.webp",
    likes: 312,
    caption: "Cozy corner vibes",
    aspect: "aspect-[4/5]", // Portrait
  },
  {
    id: 4,
    image: "/ig-feed/kopi-senja-ig-feed-3.webp",
    likes: 276,
    caption: "Latte art perfection",
    aspect: "aspect-square", // Square
  },
  {
    id: 5,
    image: "/kopi-senja-about.webp",
    likes: 198,
    caption: "Fresh croissants",
    aspect: "aspect-[3/4]", // Portrait
  },
  {
    id: 6,
    image: "/ig-feed/kopi-senja-ig-feed-4.webp",
    likes: 421,
    caption: "Coffee & good vibes",
    aspect: "aspect-square", // Square
  },
  {
    id: 7,
    image: "/menus/cold-brew.webp",
    likes: 156,
    caption: "Cold brew season",
    aspect: "aspect-[4/5]", // Portrait
  },
  {
    id: 8,
    image: "/menus/chocolate-lava-cake.webp",
    likes: 389,
    caption: "Chocolate heaven",
    aspect: "aspect-square", // Square
  },
];

export default function InstagramFeed() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-20 bg-white dark:bg-senja-brown/30 relative overflow-hidden">
      {/* Background number */}
      <div
        className="absolute top-20 left-0 text-[20rem] md:text-[30rem] font-bold text-senja-brown/5 dark:text-senja-cream/5 leading-none pointer-events-none select-none"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        05
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* EDITORIAL HEADER */}
        <div className="mb-20 md:mb-28">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-senja-brown dark:bg-senja-cream" />
            <span className="text-senja-brown/80 dark:text-senja-cream/80 text-sm tracking-[0.3em] uppercase">
              Follow Us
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
              <span className="block font-light italic">@</span>
              <span className="block font-bold">
                kopi<span className="text-senja-gold">senja</span>
              </span>
            </h2>
          </div>

          <p className="mt-8 text-senja-brown/70 dark:text-senja-cream/70 max-w-xl text-lg">
            Behind the scenes, daily brews, dan momen-momen hangat di Kopi Senja.
          </p>
        </div>

        {/* MASONRY GRID */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 space-y-4 md:space-y-6">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.id}
              href="https://instagram.com/kopisenja"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className={`block break-inside-avoid ${post.aspect} relative overflow-hidden group group-ig cursor-pointer`}
              data-hoverable
            >
              {/* IMAGE */}
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <Image
                  src={post.image}
                  alt={post.caption}
                  width={800}
                  height={1000}
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  loading="lazy"
                  priority={false}
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxIiBoZWlnaHQ9IjEiPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiM0QTNCMzIiLz48L3N2Zz4="
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 overlay-ig transition-opacity duration-500 flex flex-col justify-end p-6">
                {/* Likes count */}
                <div className="transform translate-y-4 ig-likes transition-transform duration-500">
                  <div className="flex items-center gap-2 text-white mb-2">
                    <span className="text-xl">❤️</span>
                    <span className="font-bold">{post.likes}</span>
                  </div>
                  <p className="text-white/90 text-sm line-clamp-2">
                    {post.caption}
                  </p>
                </div>

                {/* Instagram icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 overlay-ig transition-opacity duration-500 delay-100">
                  <span className="text-white text-lg">
                     <i className="fa-brands fa-instagram"></i>
                  </span>
                </div>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-white/40 opacity-0 overlay-ig transition-opacity duration-500" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-white/40 opacity-0 overlay-ig transition-opacity duration-500" />
            </motion.a>
          ))}
        </div>

        {/* FOLLOW BUTTON */}
        <div className="text-center mt-16">
          <motion.a
            href="https://instagram.com/universe.dev.id"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-10 py-5 bg-senja-brown dark:bg-senja-cream text-senja-cream dark:text-senja-brown font-medium tracking-wider uppercase text-sm hover:bg-senja-gold hover:text-senja-brown transition-all duration-300"
            data-hoverable
          >
            <span className="text-xl"><i className="fa-brands fa-instagram"></i></span>
            <span>Follow @kopisenja</span>
            <span className="text-xl">→</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}