"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookingFormData, generateWhatsAppUrl } from "@/data/contact-data";

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "guests" ? parseInt(value) || 1 : value,
    }));
    if (errors[name as keyof BookingFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = "Nama wajib diisi";
    if (!formData.phone.trim()) newErrors.phone = "Nomor HP wajib diisi";
    if (!formData.date) newErrors.date = "Tanggal wajib diisi";
    if (!formData.time) newErrors.time = "Waktu wajib diisi";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const { default: posthog } = await import("posthog-js");
    posthog.identify(formData.phone, {
       name: formData.name,
       phone: formData.phone,
    });

    posthog.capture("booking_form_submitted", {
       guests_count: formData.guests,
       reservation_date: formData.date,
       reservation_time: formData.time,
       message: formData.message,
    });
     
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulasi loading

    const whatsappUrl = generateWhatsAppUrl(formData);
    window.open(whatsappUrl, "_blank");

    setIsSubmitting(false);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 5000);
  };

  // Helper untuk styling input
  const inputClass = (hasError: boolean) => `
    w-full bg-transparent border-b py-4 text-xl md:text-2xl text-senja-brown dark:text-senja-cream 
    placeholder-senja-brown/30 dark:placeholder-senja-cream/30
    focus:outline-none focus:border-senja-gold transition-colors duration-300
    ${hasError ? "border-red-500" : "border-senja-brown/20 dark:border-senja-cream/20"}
  `;

  return (
    <form onSubmit={handleSubmit} className="space-y-8 md:space-y-12">
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="p-4 border-l-2 border-green-500 bg-green-500/10 text-green-700 dark:text-green-400"
          >
            <p className="italic">Terima kasih. Silakan lanjutkan konfirmasi di WhatsApp.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAMA */}
      <div className="relative group">
        <label htmlFor="booking-name" className="block text-xs uppercase tracking-[0.2em] text-senja-brown/80 dark:text-senja-cream/80 mb-2">
          Nama Lengkap <span className="text-senja-gold">*</span>
        </label>
        <input
          id="booking-name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={!!errors.name}
          className={inputClass(!!errors.name)}
          placeholder="Masukkan nama Anda"
        />
        <AnimatePresence>
          {errors.name && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm mt-2 italic">
              {errors.name}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* NO HP */}
      <div className="relative">
        <label htmlFor="booking-phone" className="block text-xs uppercase tracking-[0.2em] text-senja-brown/80 dark:text-senja-cream/80 mb-2">
          Nomor WhatsApp <span className="text-senja-gold">*</span>
        </label>
        <input
          id="booking-phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          aria-invalid={!!errors.phone}
          className={inputClass(!!errors.phone)}
          placeholder="0812..."
        />
        {errors.phone && <p className="text-red-500 text-sm mt-2 italic">{errors.phone}</p>}
      </div>

      {/* TANGGAL & WAKTU (Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <div>
          <label htmlFor="booking-date" className="block text-xs uppercase tracking-[0.2em] text-senja-brown/80 dark:text-senja-cream/80 mb-2">
            Tanggal Reservasi <span className="text-senja-gold">*</span>
          </label>
          <input
            id="booking-date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            aria-invalid={!!errors.date}
            min={new Date().toISOString().split("T")[0]}
            className={inputClass(!!errors.date)}
          />
          {errors.date && <p className="text-red-500 text-sm mt-2 italic">{errors.date}</p>}
        </div>
        <div>
          <label htmlFor="booking-time" className="block text-xs uppercase tracking-[0.2em] text-senja-brown/80 dark:text-senja-cream/80 mb-2">
            Waktu Kedatangan <span className="text-senja-gold">*</span>
          </label>
          <input
            id="booking-time"
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            aria-invalid={!!errors.time}
            className={inputClass(!!errors.time)}
          />
          {errors.time && <p className="text-red-500 text-sm mt-2 italic">{errors.time}</p>}
        </div>
      </div>

      {/* JUMLAH TAMU */}
      <div>
        <label htmlFor="booking-guests" className="block text-xs uppercase tracking-[0.2em] text-senja-brown/80 dark:text-senja-cream/80 mb-2">
          Jumlah Tamu
        </label>
        <div className="flex items-center gap-6 py-4 border-b border-senja-brown/20 dark:border-senja-cream/20">
          <button
            type="button"
            aria-label="Kurangi jumlah tamu"
            onClick={() => setFormData(prev => ({ ...prev, guests: Math.max(1, prev.guests - 1) }))}
            className="w-10 h-10 rounded-full border border-senja-brown/30 flex items-center justify-center hover:bg-senja-brown hover:text-senja-cream transition-colors"
          >
            -
          </button>
          <span id="booking-guests" className="text-3xl font-bold min-w-[3rem] text-center" style={{ fontFamily: "var(--font-cormorant)" }}>
            {formData.guests}
          </span>
          <button
            type="button"
            aria-label="Tambah jumlah tamu"
            onClick={() => setFormData(prev => ({ ...prev, guests: Math.min(20, prev.guests + 1) }))}
            className="w-10 h-10 rounded-full border border-senja-brown/30 flex items-center justify-center hover:bg-senja-brown hover:text-senja-cream transition-colors"
          >
            +
          </button>
          <span className="text-senja-brown/80 dark:text-senja-cream/80 ml-4">Orang</span>
        </div>
      </div>

      {/* PESAN */}
      <div>
        <label htmlFor="booking-message" className="block text-xs uppercase tracking-[0.2em] text-senja-brown/80 dark:text-senja-cream/80 mb-2">
          Catatan Khusus (Opsional)
        </label>
        <textarea
          id="booking-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={3}
          className={`${inputClass(false)} resize-none`}
          placeholder="Alergi, anniversary, permintaan khusus..."
        />
      </div>

      {/* SUBMIT BUTTON (Magnetic Style) */}
      <div className="pt-8">
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative w-full md:w-auto overflow-hidden bg-senja-brown dark:bg-senja-cream text-senja-cream dark:text-senja-brown px-12 py-6 text-sm uppercase tracking-[0.3em] font-medium transition-colors hover:bg-senja-gold hover:text-senja-brown disabled:opacity-50"
          data-hoverable
        >
          <span className="relative z-10 flex items-center justify-center gap-4">
            {isSubmitting ? "Memproses..." : "Konfirmasi via WhatsApp"}
            <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
          </span>
        </motion.button>
      </div>
    </form>
  );
}