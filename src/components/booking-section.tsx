import BookingForm from "./booking-form";
import ContactInfo from "./contact-info";
import MapsEmbed from "./maps-embed";

export default function BookingSection() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 lg:px-20 bg-senja-cream dark:bg-senja-brown relative overflow-hidden">
      {/* Background number */}
      <div
        className="absolute top-20 right-0 text-[20rem] md:text-[30rem] font-bold text-senja-brown/5 dark:text-senja-cream/5 leading-none pointer-events-none select-none"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        06
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* EDITORIAL HEADER */}
        <div className="mb-20 md:mb-28">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-senja-brown dark:bg-senja-cream" />
            <span className="text-senja-brown/80 dark:text-senja-cream/80 text-sm tracking-[0.3em] uppercase">
              Reservation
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
              <span className="block font-light italic">Reservasi</span>
              <span className="block font-bold">
                Meja <span className="text-senja-gold">Anda</span>
              </span>
            </h2>
          </div>
        </div>

        {/* MAIN GRID: FORM + INFO */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mb-20">
          {/* FORM (7/12 width) */}
          <div className="lg:col-span-7">
            <BookingForm />
          </div>

          {/* INFO (5/12 width) */}
          <div className="lg:col-span-5 lg:pl-12 lg:border-l border-senja-brown/10 dark:border-senja-cream/10">
            <ContactInfo />
          </div>
        </div>

        {/* MAP FULL WIDTH */}
        <div className="mt-12">
          <MapsEmbed />
        </div>
      </div>
    </section>
  );
}