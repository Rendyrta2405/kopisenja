import { contactInfo } from "@/data/contact-data";

export default function ContactInfo() {
  return (
    <div className="space-y-10">
      {/* ALAMAT */}
      <div>
        <h4 className="text-xs uppercase tracking-[0.3em] text-senja-brown/80 dark:text-senja-cream/80 mb-3">
          Lokasi
        </h4>
        <p className="text-xl md:text-2xl text-senja-brown dark:text-senja-cream leading-relaxed" style={{ fontFamily: "var(--font-cormorant)" }}>
          {contactInfo.address}
        </p>
      </div>

      {/* JAM OPERASIONAL */}
      <div>
        <h4 className="text-xs uppercase tracking-[0.3em] text-senja-brown/80 dark:text-senja-cream/80 mb-3">
          Jam Buka
        </h4>
        <div className="space-y-2 text-lg text-senja-brown dark:text-senja-cream">
          <div className="flex justify-between border-b border-senja-brown/10 dark:border-senja-cream/10 pb-2">
            <span>Senin - Jumat</span>
            <span className="font-medium">{contactInfo.hours.weekdays}</span>
          </div>
          <div className="flex justify-between border-b border-senja-brown/10 dark:border-senja-cream/10 pb-2">
            <span>Sabtu - Minggu</span>
            <span className="font-medium">{contactInfo.hours.weekend}</span>
          </div>
        </div>
      </div>

      {/* KONTAK */}
      <div>
        <h4 className="text-xs uppercase tracking-[0.3em] text-senja-brown/80 dark:text-senja-cream/80 mb-3">
          Hubungi Kami
        </h4>
        <div className="space-y-2">
          <a
            href={`https://wa.me/${contactInfo.whatsapp}`}
            className="block text-lg text-senja-brown dark:text-senja-cream hover:text-senja-gold transition-colors"
          >
            WhatsApp: +{contactInfo.whatsapp}
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="block text-lg text-senja-brown dark:text-senja-cream hover:text-senja-gold transition-colors"
          >
            Email: {contactInfo.email}
          </a>
        </div>
      </div>
    </div>
  );
}