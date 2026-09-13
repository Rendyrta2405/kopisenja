import Link from "next/link";
import { contactInfo } from "@/data/contact-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-senja-brown text-senja-cream relative overflow-hidden">
      {/* MARQUEE TEXT BESAR */}
      <div className="border-y border-senja-cream/10 py-8 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 mx-8">
              <span className="text-6xl md:text-8xl font-bold italic opacity-20" style={{ fontFamily: "var(--font-cormorant)" }}>
                Kopi Senja
              </span>
              <span className="text-senja-gold text-4xl">✦</span>
              <span className="text-6xl md:text-8xl font-bold italic opacity-20" style={{ fontFamily: "var(--font-cormorant)" }}>
                Est. 2019
              </span>
              <span className="text-senja-gold text-4xl">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* KOLOM 1: BRAND */}
          <div className="lg:col-span-2">
            <h3 className="text-5xl md:text-6xl font-bold italic mb-6" style={{ fontFamily: "var(--font-cormorant)" }}>
              Kopi Senja.
            </h3>
            <p className="text-senja-cream/80 max-w-md leading-relaxed text-lg">
              Menemani setiap senja Anda dengan kopi berkualitas dan suasana yang
              hangat. Sebuah persembahan dari hati untuk para pencinta kopi sejati.
            </p>
          </div>

          {/* KOLOM 2: NAVIGATION */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-senja-gold mb-6">
              Navigasi
            </h4>
            <ul className="space-y-4">
              {[
                { name: "Beranda", href: "#home" },
                { name: "Menu Kami", href: "#menu" },
                { name: "Tentang", href: "#about" },
                { name: "Reservasi", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-senja-cream/80 hover:text-senja-gold transition-colors text-lg"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 3: CONTACT */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-senja-gold mb-6">
              Kontak
            </h4>
            <ul className="space-y-4 text-senja-cream/80 text-lg">
              <li>{contactInfo.address}</li>
              <li>
                <a href={`https://wa.me/${contactInfo.whatsapp}`} className="hover:text-senja-gold transition-colors">
                  +{contactInfo.whatsapp}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-senja-gold transition-colors">
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-senja-cream/10">
          <p className="text-senja-cream/70 text-sm">
            © {currentYear} Kopi Senja. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" aria-label="Buka kebijakan privasi" className="text-senja-cream/70 hover:text-senja-gold transition-colors text-sm">
              Privacy Policy
            </a>
            <a href="#" aria-label="Buka syarat layanan" className="text-senja-cream/70 hover:text-senja-gold transition-colors text-sm">
              Terms of Service
            </a>
          </div>
          <div className="flex gap-4">
            {contactInfo.social.map((social) => (
              <a
                key={social.label}
                href={social.link}
                aria-label={`Sosial media ${social.label}`}
                className="w-10 h-10 rounded-full border border-senja-cream/20 flex items-center justify-center hover:bg-senja-gold hover:text-senja-brown hover:border-senja-gold transition-all text-sm"
              >
                 <span aria-hidden="true">
                   {social.label === "Instagram" ? "◎" : social.label === "Facebook" ? "f" : social.label === "Twitter" ? "𝕏" : "♪"}
                 </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}