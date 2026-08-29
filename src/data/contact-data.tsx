// Data kontak Kopi Senja
export const contactInfo = {
   // Nomor WhatsApp untuk booking (format: 62xxxxx)
   whatsapp: "6283171125657",
   
   // Email untuk inquiry umum
   email: "hello@kopisenja.id",
   
   // Alamat lengkap
   address: "Jl. Senja Indah No. 42, Jakarta Selatan, 12345",
   
   // Jam operasional
   hours: {
     weekdays: "07:00 - 22:00",
     weekend: "08:00 - 23:00",
   },

   // Koordinat untuk Google Maps
   coordinates: {
    lat: -6.2088,
    lng: 106.8456,
   },

   // Social media links
  social: [
       { label: "Instagram", icon: "fa-instagram", link: "https://instagram.com/universe.dev.id" }, 
       { label: "Facebook", icon: "fa-facebook", link: "https://facebook.com/universe.dev.id" }, 
       { label: "Twitter", icon: "fa-twitter", link: "https://twitter.com/@RafaelTora1934" },
       { label: "Tiktok", icon: "fa-tiktok", link: "https://tiktok.com/@universe.dev.id" }
    ],
};

// Tipe untuk form booking
// Didefinisikan di sini agar bisa di-import di multiple components
export interface BookingFormData {
   name: string;
   phone: string;
   date: string;
   time: string;
   guests: number;
   message:  string;
}

// Helper: Format pesan WhatsApp dari form data
// Ini yang akan dikirim ke WhatsApp saat user submit form
export function formatWhatsAppMessage(data: BookingFormData): string {
   return `
Halo Kopi Senja! 👋
   
Saya ingin reservasi meja dengan detail berikut:
   
👤 Nama: ${data.name}
📱 No. HP: ${data.phone}
📅 Tanggal: ${data.date}
⏰ Waktu: ${data.time}
👥 Jumlah Tamu: ${data.guests} orang

💬 Pesan tambahan:
${data.message || "Tidak ada"}

Terima kasih! ☕`;
}

// Helper: Generate URL WhatsApp dengan pesan pre-filled
// Format: https://wa.me/NOMOR?text=PESAN
export function generateWhatsAppUrl(data: BookingFormData): string {
   const message = formatWhatsAppMessage(data);

   return `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(message)}`;
}