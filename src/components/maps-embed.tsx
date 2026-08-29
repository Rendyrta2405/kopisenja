import { contactInfo } from "@/data/contact-data";

export default function MapsEmbed() {
  // Menggunakan format embed sederhana
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8456!3d-6.2088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMzEuNyJTIDEwNsKwNTAnNDQuMCJF!5e0!3m2!1sen!2sid!4v1234567890`;

  return (
    <div
      className="map-shell relative w-full h-[400px] md:h-[500px] overflow-hidden group"
      data-map-area="true"
    >
      {/* Grayscale Filter Overlay untuk efek premium */}
      <div className="absolute inset-0 z-10 pointer-events-none grayscale contrast-125 opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
      
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        title="Lokasi Kopi Senja di Jakarta"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="map-iframe w-full h-full"
      />
      
      {/* Overlay text di atas map */}
      <div className="absolute bottom-6 left-6 z-20 bg-senja-cream dark:bg-senja-brown p-6 shadow-xl">
        <h4 className="text-xs uppercase tracking-[0.3em] text-senja-brown/80 dark:text-senja-cream/80 mb-1">
          Find Us
        </h4>
        <p className="text-lg font-bold text-senja-brown dark:text-senja-cream" style={{ fontFamily: "var(--font-cormorant)" }}>
          Kopi Senja Flagship
        </p>
      </div>
    </div>
  );
}