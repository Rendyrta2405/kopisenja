import MenuClientWrapper from "./menu-client";

export default function MenuSection() {
  return (
    <section id="menu" className="py-32 px-6 md:px-12 lg:px-20 bg-senja-cream dark:bg-senja-brown relative overflow-hidden">
      {/* Background decoration - nomor besar */}
      <div
        className="absolute top-20 right-0 text-[20rem] md:text-[30rem] font-bold text-senja-brown/5 dark:text-senja-cream/5 leading-none pointer-events-none select-none"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        02
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* EDITORIAL HEADER */}
        <div className="mb-20 md:mb-28">
          {/* Top label dengan line */}
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-senja-brown dark:bg-senja-cream" />
            <span className="text-senja-brown/80 dark:text-senja-cream/80 text-sm tracking-[0.3em] uppercase">
              Our Collection
            </span>
          </div>

          {/* Heading massive editorial */}
          <div className="overflow-hidden">
            <h2
              className="text-senja-brown dark:text-senja-cream leading-[0.9]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(3rem, 8vw, 7rem)",
              }}
            >
              <span className="block font-light italic">Menu</span>
              <span className="block font-bold">
                Pilihan <span className="text-senja-gold">Kami</span>
              </span>
            </h2>
          </div>

          {/* Subtitle + counter */}
          <div className="mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <p className="text-senja-brown/70 dark:text-senja-cream/70 max-w-xl text-lg leading-relaxed">
              Setiap menu crafted dengan presisi. Dari biji kopi single origin
              hingga pastry homemade — semua dibuat dengan passion.
            </p>
            <div className="flex items-baseline gap-2">
              <span
                className="text-6xl font-bold text-senja-brown dark:text-senja-cream"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                14
              </span>
              <span className="text-senja-brown/80 dark:text-senja-cream/80 text-sm uppercase tracking-wider">
                Menu Items Available
              </span>
            </div>
          </div>
        </div>

        {/* CLIENT WRAPPER (Filter + Cards) */}
        <MenuClientWrapper />
      </div>
    </section>
  );
}